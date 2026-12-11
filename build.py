#!/usr/bin/env python3
"""Build sakeenah-web/index.html — single self-contained file.
Content JSONs are embedded verbatim from assets/ (extracted from the original APK).
Fonts (Noto Naskh Arabic + Noto Sans Arabic subsets + Amiri Quran, woff2) and logo are base64-embedded.
Rebuild: python3 build.py
"""
import base64, json, pathlib
root = pathlib.Path(__file__).parent
assets, src = root / 'assets', root / 'src'

def b64(p): return base64.b64encode(p.read_bytes()).decode()

content = (assets / 'content.json').read_text(encoding='utf-8').strip()
quran = (assets / 'quran.json').read_text(encoding='utf-8').strip()
themes = (assets / 'themes.json').read_text(encoding='utf-8').strip()
# sanity counts
assert len(json.loads(content)) == 300
assert len(json.loads(quran)) == 114
assert len(json.loads(themes)['themes']) == 16

js = (src / 'app.js').read_text(encoding='utf-8')
js = js.replace('__CONTENT__', content).replace('__QURAN__', quran).replace('__THEMES__', themes)
js = js.replace('__LOGO__', 'data:image/jpeg;base64,' + b64(assets / 'logo.jpg'))
assert '__CONTENT__' not in js and '__QURAN__' not in js

css = (src / 'app.css').read_text(encoding='utf-8')
fonts = f"""
@font-face{{font-family:'Noto Naskh Arabic';src:url(data:font/woff2;base64,{b64(assets/'noto_naskh_regular.woff2')}) format('woff2');font-weight:400;font-display:swap}}
@font-face{{font-family:'Noto Naskh Arabic';src:url(data:font/woff2;base64,{b64(assets/'noto_naskh_bold.woff2')}) format('woff2');font-weight:700;font-display:swap}}
@font-face{{font-family:'Noto Sans Arabic';src:url(data:font/woff2;base64,{b64(assets/'noto_sans_regular.woff2')}) format('woff2');font-weight:400;font-display:swap}}
@font-face{{font-family:'Noto Sans Arabic';src:url(data:font/woff2;base64,{b64(assets/'noto_sans_bold.woff2')}) format('woff2');font-weight:700;font-display:swap}}
@font-face{{font-family:'Amiri Quran';src:url(data:font/woff2;base64,{b64(assets/'amiri_quran.woff2')}) format('woff2');font-display:swap}}
"""
icon = 'data:image/jpeg;base64,' + b64(assets / 'icon_small.jpg')
html = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl" data-mode="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>سَكِينَة — رفيق قلبك في كل حين</title>
<meta name="description" content="أذكار الصباح والمساء والنوم وبعد الصلاة من حصن المسلم، أدعية من القرآن، المصحف كاملاً ومسبحة — يعمل دون إنترنت، بلا حسابات ولا تتبّع ولا إعلانات.">
<meta name="theme-color" content="#10272C">
<link rel="icon" href="{icon}">
<style>{fonts}{css}</style>
</head>
<body>
<main id="app"></main>
<nav id="bottomnav"><div class="inner">
<button data-tab="home"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/></svg></span>الرئيسية</button>
<button data-tab="azkar"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle class="fill" cx="4.5" cy="6" r="1.3"/><circle class="fill" cx="4.5" cy="12" r="1.3"/><circle class="fill" cx="4.5" cy="18" r="1.3"/></svg></span>الأذكار</button>
<button data-tab="comfort"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.5 7.2-8.5 11.2z"/></svg></span>طمأنينة</button>
<button data-tab="tasbeeh"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="10.5" r="7" stroke-width="3" stroke-dasharray="0.1 4.35"/><path d="M12 17.5v2.2"/><circle class="fill" cx="12" cy="21.3" r="1.4"/></svg></span>المسبحة</button>
<button data-tab="library"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg></span>مكتبتي</button>
</div></nav>
<div id="toast"></div>
<script>{js}</script>
</body>
</html>
"""
out = root / 'index.html'
out.write_text(html, encoding='utf-8')
print(out, f"{out.stat().st_size/1024:.0f} KB")
