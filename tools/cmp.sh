#!/bin/bash
# usage: cmp.sh name t1 t2 ...  → /home/claude/cmp/name.jpg  (rows: source | ours | 50% overlay)
name=$1; shift
D=/home/claude/cmp/$name; rm -rf $D; mkdir -p $D
for t in "$@"; do ffmpeg -v error -y -ss $t -i ${SRC:-/home/claude/tt/up.mp4} -frames:v 1 -vf scale=270:480 $D/s_$t.png; done
cd $(git rev-parse --show-toplevel)/remotion && CHR=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1) node stills.mjs $D 0.25 ${COMP:-R06Src} "$@" >/dev/null 2>&1 || node stills.mjs $D 0.25 ${COMP:-R06Src} "$@"
python3 - "$D" "$@" <<'PY'
import sys
from PIL import Image, ImageDraw, ImageChops
D=sys.argv[1]; ts=sys.argv[2:]
cols=len(ts); S=Image.new('RGB',(270*cols,480*3),(40,40,40))
for i,t in enumerate(ts):
    a=Image.open(f'{D}/s_{t}.png').convert('RGB'); b=Image.open(f'{D}/o_{t}.png').convert('RGB').resize((270,480))
    S.paste(a,(i*270,0)); S.paste(b,(i*270,480)); S.paste(Image.blend(a,b,0.5),(i*270,960))
    ImageDraw.Draw(S).text((i*270+4,4),t,fill=(255,255,0))
S.save(sys.argv[1]+'.jpg',quality=85)
PY
echo $D.jpg
