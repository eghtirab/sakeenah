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
<html lang="ar" dir="rtl" data-mode="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>سَكِينَة — رفيق قلبك في كل حين</title>
<meta name="description" content="أذكار الصباح والمساء والنوم وبعد الصلاة من حصن المسلم، أدعية من القرآن، المصحف كاملاً ومسبحة — يعمل دون إنترنت، بلا حسابات ولا تتبّع ولا إعلانات.">
<meta name="theme-color" content="#0B1624">
<link rel="icon" href="{icon}">
<style>{fonts}{css}</style>
</head>
<body>
<main id="app"></main>
<nav id="bottomnav"><div class="inner">
<button data-tab="home"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg></span>الرئيسية</button>
<button data-tab="azkar"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg></span>الأذكار</button>
<button data-tab="comfort"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></span>طمأنينة</button>
<button data-tab="tasbeeh"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg></span>المسبحة</button>
<button data-tab="library"><span class="ind"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></span>مكتبتي</button>
</div></nav>
<div id="toast"></div>
<script>{js}</script>
</body>
</html>
"""
out = root / 'index.html'
out.write_text(html, encoding='utf-8')
print(out, f"{out.stat().st_size/1024:.0f} KB")
