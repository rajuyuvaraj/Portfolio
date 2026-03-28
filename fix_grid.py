import re

with open('Landing page..html', 'r', encoding='utf-8') as f:
    html = f.read()

pattern = r'<div class="grid grid-cols-1 md:grid-cols-2 gap-8" data-purpose="project-grid">.*?</div>\n</section>'
repl = r'''<div class="w-full max-w-[600px] h-[600px] aspect-square mx-auto relative flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing rounded-[2rem] border border-white/5" data-purpose="project-grid">
<div id="circular-gallery-container" class="absolute w-full h-full inset-0 z-10"></div>
</div>
</section>'''

html_new = re.sub(pattern, repl, html, flags=re.DOTALL)
print("Replaced:", html != html_new)

with open('Landing page..html', 'w', encoding='utf-8') as f:
    f.write(html_new)
