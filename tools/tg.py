"""Telegram bridge for the Mitic pipeline. Token comes from the TG env var (a
GitHub secret) and is never printed. The owner's chat id is learned from the
first private message the bot receives (owner sends /start) and kept in
state.json -> telegram.chat_id. Incoming owner messages are appended to
tg/inbox.json so a Claude session can read approvals («تأییده») and change
requests."""
import json, os, sys, urllib.request, uuid, mimetypes
TOKEN = os.environ["TG"].strip(); API = f"https://api.telegram.org/bot{TOKEN}/"
state = json.load(open("state.json")); tg = state.setdefault("telegram", {})
os.makedirs("tg", exist_ok=True)
def call(method, data=None, files=None):
    if files:
        b = uuid.uuid4().hex; body = b""
        for k, v in (data or {}).items():
            body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
        for k, path in files.items():
            mt = mimetypes.guess_type(path)[0] or "application/octet-stream"
            body += (f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{os.path.basename(path)}"\r\n'
                     f"Content-Type: {mt}\r\n\r\n").encode() + open(path, "rb").read() + b"\r\n"
        body += f"--{b}--\r\n".encode()
        req = urllib.request.Request(API + method, body, {"Content-Type": f"multipart/form-data; boundary={b}"})
    else:
        req = urllib.request.Request(API + method, json.dumps(data or {}).encode(), {"Content-Type": "application/json"})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    if not r.get("ok"): raise SystemExit(f"telegram error in {method}: {r.get('description')}")
    return r["result"]
def inbox():
    ups = call("getUpdates", {"offset": tg.get("offset", 0), "timeout": 0})
    box = json.load(open("tg/inbox.json")) if os.path.exists("tg/inbox.json") else []
    for u in ups:
        tg["offset"] = u["update_id"] + 1
        m = u.get("message") or u.get("edited_message")
        if not m or m["chat"]["type"] != "private": continue
        if not tg.get("chat_id"):
            tg["chat_id"] = m["chat"]["id"]
            call("sendMessage", {"chat_id": tg["chat_id"], "text": "سلام! از این به بعد ریل‌های روزانه‌ی میتیک اینجا میاد. برای انتشار، «تأییده» بفرست؛ برای تغییر، توضیحش رو بنویس."})
        if m["chat"]["id"] != tg["chat_id"]: continue
        box.append({"id": m["message_id"], "date": m["date"], "text": m.get("text") or m.get("caption") or ""})
    json.dump(box[-200:], open("tg/inbox.json", "w"), ensure_ascii=False, indent=1)
    json.dump(state, open("state.json", "w"), ensure_ascii=False, indent=2)
    print("messages:", len(box), "chat linked:", bool(tg.get("chat_id")))
def send():
    inbox()
    if not tg.get("chat_id"): raise SystemExit("no chat linked yet: owner must send /start to the bot")
    path, text = os.environ.get("FILE", ""), os.environ["TEXT"]
    if path.endswith(".mp4"):
        import subprocess
        import shutil
        meta = {"width": 1080, "height": 1920}; files = {"video": path}
        if shutil.which("ffprobe") and shutil.which("ffmpeg"):
            pr = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", path]))
            st = pr["streams"][0]; meta = {"width": st["width"], "height": st["height"], "duration": int(float(pr["format"]["duration"]) + 0.5)}
            thumb = "/tmp/thumb.jpg"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "3", "-i", path, "-frames:v", "1", "-vf", "scale=320:-2", thumb], check=True)
            files["thumbnail"] = thumb
        call("sendVideo", {"chat_id": tg["chat_id"], "caption": text[:1024], "supports_streaming": "true", **meta}, files)
        if len(text) > 1024: call("sendMessage", {"chat_id": tg["chat_id"], "text": text})
    elif path:
        call("sendPhoto", {"chat_id": tg["chat_id"], "caption": text[:1024]}, {"photo": path})
    else:
        call("sendMessage", {"chat_id": tg["chat_id"], "text": text})
    print("sent")
{"inbox": inbox, "send": send}[sys.argv[1]]()
