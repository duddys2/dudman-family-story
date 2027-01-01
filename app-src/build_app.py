import json, base64, re, html, pathlib
root = pathlib.Path('/workspace/family-tree')
people = json.load(open(root/'data/people.json'))
families = json.load(open(root/'data/families.json'))
md = open(root/'data/transcription.md', encoding='utf-8').read()

def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
    return s
def md2html(block):
    out = []; stack = []
    def close_to(n):
        while len(stack) > n: out.append('</ul>'); stack.pop()
    for line in block.split('\n'):
        if not line.strip() or line.strip() == '---': close_to(0); continue
        m = re.match(r'^(\s*)- (.*)$', line)
        if m:
            depth = len(m.group(1)) // 2 + 1
            while len(stack) < depth: out.append('<ul>'); stack.append(1)
            close_to(depth)
            out.append('<li>' + inline(m.group(2)) + '</li>'); continue
        close_to(0)
        if line.startswith('### '): out.append('<h4>' + inline(line[4:]) + '</h4>')
        elif line.startswith('|') : continue
        elif line.startswith('#'): continue
        else: out.append('<p>' + inline(line) + '</p>')
    close_to(0)
    return '\n'.join(out)
parts = re.split(r'^## (Scan \d.*)$', md, flags=re.M)
sections = {}
for i in range(1, len(parts), 2):
    n = int(re.match(r'Scan (\d)', parts[i]).group(1)); sections[n] = (parts[i], parts[i+1])
meta = {
 1: ('Scan 1: the main sheet, "DUDMAN FAMILY TREE"', 'The big sheet: David Dudman and Ellen Moody at the top, down through the photographers and the Spencer and Fraser branches to Alan and his three sons.'),
 2: ('Scan 2: the "extras" sheet', "Alan's later partners, the Moriarty and Gladwin branch, and Alan's three sons with their families."),
 3: ('Scan 3: notebook page', "Bob's family (Robert Charles Dudman, Susan Welsh and their children) and Alan's marriages. The page edges are cut off."),
 4: ('Scan 4: notebook page', "Robert Albert Fraser Spencer Dudman's children, and Joan's family with the Franklins."),
 5: ('Scan 5: the "GILBERT \u2013 WATSON FAMILY" chart', "A white-on-black chart of Keith's mother's side: Gilbert, Furr, Watson and Barnes ancestors, Cyril and Mabel, their children, and Keith and Neil's families. The right-hand edge is cut off in the photo.")
}
scans = []
for n in range(1, 6):
    b = base64.b64encode(open(root/f'app-src/scan{n}.jpg', 'rb').read()).decode()
    scans.append({'id': n, 'title': meta[n][0], 'desc': meta[n][1], 'img': 'data:image/jpeg;base64,' + b, 'html': md2html(sections[n][1])})
data = {'people': people, 'families': families, 'scans': scans}
JS_FILES = ['core', 'source_filter', 'provenance', 'tree', 'profile', 'photos', 'phototags', 'historical_media', 'jemniky_map', 'england_map', 'tabs', 'rest', 'edit', 'add_relative', 'records', 'admin', 'stories', 'family_story', 'whatsnew', 'main', 'i18n', 'surnames', 'reports', 'feedback', 'viewing_as', 'memories', 'unknown_photos', 'discoveries', 'research_queue', 'autotranslate', 'minitree', 'family_shared', 'map_links']
js_body = ''.join(open(root/f'app-src/{f}.js', encoding='utf-8').read() + '\n' for f in JS_FILES)
# Branch anchors (people the layout and the jump buttons look up by name) are pinned to their ids from the ORIGINAL dataset,
# so that correcting a name in the app can never break the app.
def py_findp(given, surname, mid):
    for p in people:
        if p['given'] == given and (not surname or p['surname'] == surname or p['maidenName'] == surname) and (not mid or (p['middle'] or '').startswith(mid)):
            return p['id']
anchors = {}
for g, s_, m_ in re.findall(r"(?:findP|\bid)\(\s*'([^']*)'\s*(?:,\s*(null|'[^']*'))?\s*(?:,\s*'([^']*)')?\s*\)", js_body) and [(a, (b or '').strip("'") if b != 'null' else '', c) for a, b, c in re.findall(r"(?:findP|\bid)\(\s*'([^']*)'\s*(?:,\s*(null|'[^']*'))?\s*(?:,\s*'([^']*)')?\s*\)", js_body)]:
    pid = py_findp(g, s_, m_)
    if pid: anchors['|'.join([g, s_, m_])] = pid
js = "'use strict';\nconst ANCHORS = " + json.dumps(anchors) + ';\n' + js_body
source_baseline = json.load(open(root/'app-src/source_baseline.json', encoding='utf-8'))
source_baseline_js = json.dumps(source_baseline, ensure_ascii=False).replace('</', '<' + chr(92) + '/')
js = js.replace('const ANCHORS = ', 'const SOURCE_BASELINE = ' + source_baseline_js + ';' + chr(10) + 'const ANCHORS = ', 1)
# Shared Help assets: the live shell also loads these for app bundles not yet rebuilt.
help_js = (root/'help/help.js').read_text(encoding='utf-8')
help_html = (root/'help/panel.html').read_text(encoding='utf-8')
js += chr(10) + help_js + chr(10)
css = open(root/'app-src/style.css', encoding='utf-8').read()
tpl = open(root/'app-src/template.html', encoding='utf-8').read()
tpl = tpl.replace('<!--HELP-->', help_html)
dj = json.dumps(data, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '<\\!--')
out = tpl.replace('/*CSS*/', css).replace('/*JS*/', js).replace('/*DATA*/null', dj)
(root/'app').mkdir(exist_ok=True)
open(root/'app/index.html', 'w', encoding='utf-8').write(out)
print(len(out)/1e6, 'MB')
if (root/'media').is_dir():
 import shutil
 shutil.copytree(root/'media', root/'app'/'media', dirs_exist_ok=True)
if (root/'help').is_dir():
 import shutil
 shutil.copytree(root/'help', root/'app'/'help', dirs_exist_ok=True)

# ---- protected bundle for the hosted (login) version: nothing here goes into the public repo ----
body = tpl.split('<body>', 1)[1].split('<script>', 1)[0]
bundle = {'html': body, 'css': css, 'js': js}
hosted_data = {'people': people, 'families': families,
               'scans': [{k: v for k, v in s.items() if k != 'img'} for s in scans]}
outdir = root/'deploy-bundle'; outdir.mkdir(exist_ok=True)
json.dump(bundle, open(outdir/'bundle.json', 'w', encoding='utf-8'), ensure_ascii=False)
json.dump(hosted_data, open(outdir/'data.json', 'w', encoding='utf-8'), ensure_ascii=False)
json.dump({'protected': sorted(set(anchors.values()) | {'P107', 'P111', 'P113', 'P118', 'P216', 'P168', 'P250', 'P183', 'P181', 'P185', 'P155', 'P191', 'P193', 'P162', 'P195', 'P197', 'P223', 'P225'})}, open(outdir/'config.json', 'w', encoding='utf-8'))
print('anchors', len(anchors), 'protected', len(set(anchors.values())))
print('bundle written', outdir)
