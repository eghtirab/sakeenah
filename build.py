#!/usr/bin/env python3
"""Build sakeenah-web/index.html — single self-contained file.
Content JSONs are embedded verbatim from assets/ (extracted from the original APK).
Fonts (Amiri regular/bold + Amiri Quran, woff2) and logo are base64-embedded.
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
@font-face{{font-family:'Amiri';src:url(data:font/woff2;base64,{b64(assets/'amiri_regular.woff2')}) format('woff2');font-weight:normal;font-display:swap}}
@font-face{{font-family:'Amiri';src:url(data:font/woff2;base64,{b64(assets/'amiri_bold.woff2')}) format('woff2');font-weight:bold;font-display:swap}}
@font-face{{font-family:'Amiri Quran';src:url(data:font/woff2;base64,{b64(assets/'amiri_quran.woff2')}) format('woff2');font-display:swap}}
"""
icon = 'data:image/jpeg;base64,' + b64(assets / 'icon_small.jpg')
html = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl" data-palette="emerald" data-mode="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>سَكِينَة — رفيق قلبك في كل حين</title>
<meta name="description" content="أذكار الصباح والمساء والنوم وبعد الصلاة من حصن المسلم، أدعية من القرآن، المصحف كاملاً ومسبحة — يعمل دون إنترنت، بلا حسابات ولا تتبّع ولا إعلانات.">
<meta name="theme-color" content="#0e5b45">
<link rel="icon" href="{icon}">
<style>{fonts}{css}</style>
</head>
<body>
<main id="app"></main>
<nav id="bottomnav"><div class="inner">
<button data-tab="home"><span class="ic">⌂</span>الرئيسية</button>
<button data-tab="azkar"><span class="ic">📿</span>الأذكار</button>
<button data-tab="comfort"><span class="ic">🕊️</span>طمأنينة</button>
<button data-tab="library"><span class="ic">📚</span>مكتبتي</button>
<button data-tab="tasbeeh"><span class="ic">◉</span>المسبحة</button>
</div></nav>
<div id="toast"></div>
<script>{js}</script>
</body>
</html>
"""
out = root / 'index.html'
out.write_text(html, encoding='utf-8')
print(out, f"{out.stat().st_size/1024:.0f} KB")
