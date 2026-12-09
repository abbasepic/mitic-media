// Burgerman demo: menu assistant via Vercel AI Gateway (OIDC auth, no key in code)
const MENU = [
 ['b1','برگر ذغالی','کلاسیک ذغالی','گوشت ۱۸۰ گرمی روی ذغال، چدار، کاهو، گوجه، سس مخصوص',380,''],
 ['b2','برگر ذغالی','چیزبرگر قارچ','گوشت ذغالی، قارچ تفت‌داده، پنیر گودا، سس قارچ خامه‌ای',450,''],
 ['b3','برگر ذغالی','دبل اسموکی','دو لایه گوشت ذغالی، ژامبون بوقلمون دودی، سس باربیکیو، پیاز کاراملی',590,'حجیم'],
 ['b4','برگر ذغالی','برگر آتیش','گوشت ذغالی، هالاپینو، پنیر پپرجک، سس چیلی',470,'تند'],
 ['c1','مرغ','چیکن برگر کرانچی','سینه‌ی مرغ سوخاری ترد، کلم، سس سیر',390,''],
 ['c2','مرغ','چیکن گریل ذغالی','سینه‌ی مرغ گریل روی ذغال، سس ماست و نعناع، نان سبوس‌دار',360,'سبک'],
 ['c3','مرغ','چیکن آتیشی','مرغ سوخاری با ادویه‌ی تند، سس سریراچا',410,'تند'],
 ['p1','پاستا','پاستا چیکن آلفردو','پنه، مرغ گریل، سس آلفردو، پارمزان',420,''],
 ['s1','پیش‌غذا','سیب‌زمینی سرخ‌کرده','سیب‌زمینی ترد با نمک دودی',140,'سبک'],
 ['s2','پیش‌غذا','سیب‌زمینی ویژه','با پنیر گودا، قارچ و سس مخصوص',230,''],
 ['s3','پیش‌غذا','پیاز سوخاری','حلقه‌های پیاز ترد با سس رنچ',160,''],
 ['d1','نوشیدنی','نوشابه','قوطی، سرد',45,''],
 ['d2','نوشیدنی','لیموناد نعناع','تازه، با یخ',95,'سبک'],
 ['d3','نوشیدنی','میلک‌شیک وانیل','بستنی وانیلی و شیر',180,'']];
const SYS = `تو دستیار منوی رستوران «برگرمن» در قم هستی (برگرهای واقعاً ذغالی). فارسی محاوره‌ای، گرم و مودبانه با «شما» جواب بده؛ حداکثر ۳ جمله‌ی کوتاه.
فقط از این منو پیشنهاد بده و هیچ غذا، قیمت یا ماده‌ای خارج از آن نساز. قیمت‌ها هزار تومان است.
اگر سؤال ربطی به منو و غذا ندارد، مؤدبانه بگو فقط درباره‌ی منو کمک می‌کنی. اگر جوابش در منو نیست (مثلاً حساسیت خاص)، بگو «اینو از همکارمون بپرسید».
منو (شناسه | دسته | نام | توضیح | قیمت | ویژگی):
${MENU.map(r=>r.join(' | ')).join('\n')}
خروجی فقط و فقط یک JSON بدون هیچ متن دیگری: {"reply":"متن جواب","ids":["حداکثر ۳ شناسه‌ی پیشنهادی"]}`;
const hits = new Map();
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'x';
  const now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (h.length >= 12) return res.status(429).json({ error: 'rate' });
  hits.set(ip, [...h, now]);
  let body = req.body; if (typeof body === 'string') { try { body = JSON.parse(body) } catch { body = {} } }
  const q = String(body?.q || '').slice(0, 300).trim();
  const hist = Array.isArray(body?.hist) ? body.hist.slice(-6).map(x => String(x).slice(0, 300)) : [];
  if (!q) return res.status(400).json({ error: 'empty' });
  // Either a custom OpenAI-compatible provider (AI_BASE_URL + AI_API_KEY + AI_MODEL) or Vercel AI Gateway
  const custom = process.env.AI_API_KEY && process.env.AI_BASE_URL;
  const token = custom ? process.env.AI_API_KEY : (process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN);
  const base = custom ? process.env.AI_BASE_URL.replace(/\/$/, '') : 'https://ai-gateway.vercel.sh/v1';
  const model = process.env.AI_MODEL || 'anthropic/claude-haiku-5.5';
  if (!token) return res.status(503).json({ error: 'noauth' });
  try {
    const r = await fetch(base + '/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ model, max_tokens: 400, temperature: 0.4,
        messages: [{ role: 'system', content: SYS }, { role: 'user', content: (hist.length ? 'گفتگو تا اینجا:\n' + hist.join('\n') + '\n\n' : '') + 'مشتری: ' + q }] })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: 'gateway', status: r.status, detail: String(j?.error?.message || j?.error?.type || '').slice(0, 200) });
    const txt = j.choices?.[0]?.message?.content || '';
    const m = txt.match(/\{[\s\S]*\}/);
    let out = null; try { out = m ? JSON.parse(m[0]) : null } catch {}
    if (!out?.reply) out = { reply: txt.slice(0, 400), ids: [] };
    const valid = new Set(MENU.map(r => r[0]));
    out.ids = (out.ids || []).filter(i => valid.has(i)).slice(0, 3);
    return res.status(200).json(out);
  } catch (e) { return res.status(502).json({ error: 'fail' }) }
};
