#!/usr/bin/env python3
"""Edit-safe merge of Dad's scan 5 (GILBERT - WATSON FAMILY chart) into the LIVE dataset.

Reads the live dataset, builds a patch (new people/families + gap-filling updates of existing people, never overwriting
existing values) and applies it through the admin_apply_patch RPC as ONE undoable entry in the edit log.
Run:  python3 merge_scan5.py --dry-run | --apply
"""
import json, sys, copy, base64, urllib.request, pathlib
root = pathlib.Path('/workspace/family-tree')
cfg = json.load(open(root/'deploy-secrets/supabase.json')); secret = open(root/'deploy-secrets/admin_secret').read().strip()
def rpc(fn, payload):
    req = urllib.request.Request(f"{cfg['url']}/rest/v1/rpc/{fn}", data=json.dumps(payload).encode(), headers={'apikey': cfg['publishable_key'], 'Content-Type': 'application/json'})
    return json.loads(urllib.request.urlopen(req, timeout=120).read() or 'null')
state = rpc('admin_get_state', {'p_secret': secret})['data']
people = {p['id']: p for p in state['people']}; fams = {f['id']: f for f in state['families']}
if any("Dad's scan 5" in (p.get('sources') or []) for p in people.values()):
    sys.exit('Scan 5 is already merged (someone cites it). Nothing to do.')
S5 = "Dad's scan 5"
nextp = max(int(i[1:]) for i in people) + 1; nextf = max(int(i[1:]) for i in fams) + 1
newp, newf = {}, {}; upd = {}; fupd = {}
def np_(key, given, middle, surname, maiden, gender, bdate=None, ddate=None, notes=None, conf='probable (single handwritten source: Dad\u2019s scan 5)', conflicts=None):
    global nextp
    pid = f'P{nextp:03d}'; nextp += 1
    p = {'id': pid, 'given': given, 'middle': middle, 'surname': surname, 'maidenName': maiden, 'gender': gender,
         'birth': {'date': bdate, 'place': None}, 'death': {'date': ddate, 'place': None}, 'notes': notes, 'sources': [S5], 'confidence': conf}
    if conflicts: p['conflicts'] = conflicts
    newp[key] = p; return pid
def nf_(partners, children, mdate=None, notes=None, conf=None):
    global nextf
    fid = f'F{nextf:03d}'; nextf += 1
    newf[fid] = {'id': fid, 'partners': partners, 'marriage': {'date': mdate, 'place': None}, 'children': children, 'sources': [S5], 'confidence': conf or 'probable (Dad\u2019s scan 5)', 'notes': notes}
    return fid
def upd_(pid):
    if pid not in upd: upd[pid] = copy.deepcopy(people[pid])
    return upd[pid]
def add_src(p):
    if S5 not in p['sources']: p['sources'].append(S5)
def fill(pid, path, val, note=None):
    p = upd_(pid); o = p
    keys = path.split('.')
    for k in keys[:-1]: o = o[k]
    cur = o.get(keys[-1])
    if cur in (None, ''): o[keys[-1]] = val
    add_src(p)
    if note: p['notes'] = ((p.get('notes') or '') + (' ' if p.get('notes') else '') + note).strip()
def conflict(pid, text):
    p = upd_(pid); p.setdefault('conflicts', [])
    if text not in p['conflicts']: p['conflicts'].append(text)
def alt(pid, text):
    p = upd_(pid); p.setdefault('alternateNames', [])
    if text not in p['alternateNames']: p['alternateNames'].append(text)

# ---- find existing people by id (checked against names so an id mix-up cannot happen) ----
def need(pid, given, surname):
    p = people[pid]; assert p['given'].lower().startswith(given.lower()[:4]) and (surname is None or surname in (p['surname'], p['maidenName'])), (pid, p['given'], p['surname'])
    return pid
CYRIL, MABEL, DEIRDRE, HILARY = need('P090', 'Cyril', 'Gilbert'), need('P091', 'Mabel', 'Gilbert'), need('P092', 'Deirdre', 'Gilbert'), need('P063', 'Hilary', 'Gilbert')
ALAN, CLIVE, KEITH, NEIL = need('P062', 'Alan', 'Dudman'), need('P072', 'Clive', 'Dudman'), need('P075', 'Keith', 'Dudman'), need('P076', 'Neil', 'Dudman')
SIMONA, JONAS, VERA, FERD = need('P077', 'Simona', 'Dudman'), need('P078', 'Jonas', 'Dudman'), need('P081', 'Vera', 'Dudman'), need('P082', 'Ferdinand', 'Dudman')
ADRIAN, MALCOLM = need('P093', 'Adrian', 'Pen'), need('P094', 'Malcom', 'Pen')

# ---- new people: Gilbert line ----
henry_g = np_('henry_g', 'Henry', None, 'Gilbert', None, 'M', '1851', None, 'Cyril\u2019s grandfather. Top left of the chart.')
fanny = np_('fanny', 'Fanny', None, 'Gilbert', 'Ryder', 'F', '1853', None, 'Written \u201cFanny Ryder\u201d, born 1853; shown here under her married surname.')
henry_j = np_('henry_j', 'Henry', 'James', 'Gilbert', None, 'M', '1.10.1881', '28.12.1952', 'Cyril\u2019s father. Chart: \u201c72 years\u201d. The middle name is written \u201cJAMSS\u201d, read as James (the second letter is unclear). He was born in 1881, six years before his parents\u2019 recorded marriage on this chart (22.12.1887).',
    conflicts=['Born 1.10.1881 but his parents\u2019 marriage is written as 22.12.1887 on the same chart: one of the years may be misread, or he was born before they married.'])
ethel = np_('ethel', 'Ethel', None, 'Gilbert', 'Furr', 'F', '16.5.1886', '19.7.1956', 'Cyril\u2019s mother. Chart: \u201c70 years\u201d.')
furr = np_('furr', 'Charles', None, 'Furr', None, 'M', None, None, 'Ethel\u2019s father; no dates on the chart.')
french = np_('french', 'Sarah', None, 'Furr', 'French', 'F', None, None, 'Ethel\u2019s mother. The chart writes \u201cSARAH FRENCH\u201d, read as her maiden name.')
# ---- Watson / Barnes line ----
je_w = np_('je_w', 'John', 'Edward', 'Watson', None, 'M', None, None, 'Top of the chart; no dates.')
me_w = np_('me_w', 'Mary', 'Elizabeth', 'Watson', None, 'F', None, None, 'Written \u201cMARY ELIZABETH\u201d only; the surname Watson is assumed from her husband. The second word of her name is badly written and may not be \u201cElizabeth\u201d.')
aug = np_('aug', 'Augustus', 'William', 'Watson', None, 'M', None, None, 'Son of John Edward and Mary Elizabeth Watson. His wife is not shown on the chart.')
george_s = np_('george_s', 'George', None, 'Watson', None, 'M', None, '21.6.1928', 'Mabel\u2019s father. Chart: \u201cdied 21-6 1928, 45 years\u201d, so born about 1883. Not the same person as his son George (b. 1907).')
lillian_c = np_('lillian_c', 'Lillian', 'Constance', 'Watson', 'Barnes', 'F', '25.1.1881', '1.2.1923', 'Mabel\u2019s mother. Chart: \u201c42 years\u201d.')
sam_b = np_('sam_b', 'Samuel', None, 'Barnes', None, 'M', None, None, 'Lillian Constance\u2019s father; no dates on the chart.')
hannah = np_('hannah', 'Hannah', 'Marie', 'Barnes', 'Slater', 'F', None, None, 'Lillian Constance\u2019s mother. Written \u201cHANNAH MARIE SLATER\u201d with \u201cMARIE\u201d floating at the right end of the line.')
# Mabel's siblings and cousins
lil_may = np_('lil_may', 'Lillian', 'May', 'Nash', 'Watson', 'F', '17.12.1911', None, 'Mabel\u2019s sister. On the chart as \u201cLILLIAN MAY WATSON\u201d, married to Ernest Nash.')
ernest = np_('ernest', 'Ernest', None, 'Nash', None, 'M', '7.11.1911', None, 'Husband of Lillian May Watson.')
rita = np_('rita', 'Rita', 'Joy', 'Nash', None, 'F', '1.7.1951', None, 'Daughter of Lillian May and Ernest. Her married name, if any, is not on the chart.')
maya = np_('maya', 'Maya', 'Estell', 'Nash', None, 'F', '22.8.1991', None, 'Written \u201c22 8 91\u201d, read as 1991. The word \u201cHEROD\u201d is written beside her name: it may be a surname or a partner\u2019s name and is not understood yet.',
    conflicts=['The word \u201cHEROD\u201d is written next to Maya Estell Nash on scan 5. Is it Rita\u2019s husband, Maya\u2019s surname or something else?'])
george_j = np_('george_j', 'George', None, 'Watson', None, 'M', '7.1.1907', '15.12.1985', 'Mabel\u2019s brother (son of George and Lillian Constance). The death year is written very small and could be 1985 or 1983.')
alice = np_('alice', 'Alice', None, 'Watson', 'Gregory', 'F', '17.6.1905', '20.9.1977', 'Wife of George Watson (b. 1907). Written \u201c17-6-05\u201d, read as 1905.')
audrey = np_('audrey', 'Audrey', None, 'Watson', None, 'F', '3.12.1936', None, 'Daughter of George and Alice. Written \u201c3.12.36\u201d. Her married name, if any, is not on the chart.')
james = np_('james', 'James', None, 'Watson', None, 'M', '22.8.1932', None, 'Son of George and Alice. The last digit of the year is smudged on the photo (1932 or 1938).',
    conflicts=['James Watson\u2019s birth year is smudged on scan 5 (1932? 1938?).'])
jean = np_('jean', 'Jean', None, 'Watson', 'Bower', 'F', '2.11.', None, 'Wife of James Watson. The year of her birth is cut off at the edge of the photo.')
michael = np_('michael', 'Michael', None, 'Watson', None, 'M', '2.7.1966', None, 'Son of James and Jean. Written \u201c2-7 1966\u201d.')

# ---- families ----
f_je = nf_([je_w, me_w], [aug])
f_aug = nf_([aug], [george_s], notes='Only Augustus is shown as parent; no wife is drawn.')
f_sam = nf_([sam_b, hannah], [lillian_c])
f_gs = nf_([george_s, lillian_c], [george_j, lil_may, 'P091'], notes='Children in the order drawn on the chart: George (1907), Lillian May (1911), Mabel Constance (1913).')
f_hg = nf_([henry_g, fanny], [henry_j], '22.12.1887')
f_fr = nf_([furr, french], [ethel])
f_hj = nf_([henry_j, ethel], ['P090'], '4.4.1908')
f_nash = nf_([lil_may, ernest], [rita])
f_rita = nf_([rita], [maya], notes='Only Rita is shown as parent; \u201cHEROD\u201d is written beside Maya and may be Rita\u2019s husband.')
f_gj = nf_([george_j, alice], [audrey, james])
f_jam = nf_([james, jean], [michael], '4.8.', notes='Marriage written \u201c4 8 \u2026\u201d: the year is cut off at the edge of the photo.')

# ---- existing people: only fill gaps, add the source, record disagreements ----
p = upd_(CYRIL)
if p['middle'] == 'H.': p['middle'] = 'Henry'
fill(CYRIL, 'birth.date', '15.1.1911'); fill(CYRIL, 'death.date', '16.8.2005', 'Scan 5: \u201c94 years\u201d. Scan 5 gives his middle name as Henry and his marriage to Mabel as 5.3.1938, matching FreeBMD (Cyril H. Gilbert m. Watson, Q1 1938).')
upd[CYRIL]['confidence'] = 'confirmed (Keith, FreeBMD and Dad\u2019s scan 5 agree)'
fill(MABEL, 'birth.date', '11.12.1913'); fill(MABEL, 'death.date', '22.12.1992', 'Scan 5: \u201c79 years\u201d. Scan 5 calls her \u201cMabel Constance Watson\u201d.')
alt(MABEL, 'Mabel Constance Watson (scan 5)')
conflict(MABEL, 'Middle name: Keith and the old file say \u201cMabel May\u201d; Dad\u2019s scan 5 writes \u201cMABEL CONSTANCE WATSON\u201d. Her mother was Lillian Constance, so Constance may be right.')
fill(DEIRDRE, 'birth.date', '29.5.1942', 'Scan 5 writes her name \u201cDeirdre Margaret Gilbert\u201d and her sons as Adrian and Malcolm Penn (double n).'); upd[DEIRDRE]['middle'] = upd[DEIRDRE]['middle'] or 'Margaret'
fill(HILARY, 'birth.date', '31.7.1948'); alt(HILARY, 'Hilary Mavis Gilbert? (scan 5, \u201cMAV?S\u201d)')
conflict(HILARY, 'Middle name: scan 5 is written \u201cHILARY MAV\u00b7S\u201d, which reads as Mavis; scan 1 was read as \u201cMaris\u201d, FreeBMD gives only \u201cM.\u201d. Mavis looks more likely on the neater scan 5 lettering.')
fill(ADRIAN, 'birth.date', '17.8.1971'); alt(ADRIAN, 'Adrian Penn (scan 5)'); conflict(ADRIAN, 'Surname spelling: old file \u201cPen\u201d, Dad\u2019s scan 5 \u201cPenn\u201d.')
fill(MALCOLM, 'birth.date', '12.12.1976'); alt(MALCOLM, 'Malcolm Penn (scan 5)'); conflict(MALCOLM, 'Spelling: old file \u201cMalcom Pen\u201d, Dad\u2019s scan 5 \u201cMalcolm Penn\u201d.')
for pid in (ALAN, CLIVE, KEITH, NEIL, SIMONA, JONAS): add_src(upd_(pid))
fill(ALAN, 'birth.date', '27.10.1946')
fill(VERA, 'maidenName', 'Zemanov\u00e1', 'Scan 5 writes \u201cVera Zemanov\u00e1\u201d and a birth date that reads 1.9.1975.'); fill(VERA, 'birth.date', '1.9.1975')
conflict(VERA, 'Birth date on scan 5 is written \u201c1.9975\u201d: read as 1.9.1975, not certain.')
conflict(FERD, 'On scan 5 the name is written in an odd hand (\u201cFORDINAND\u201d), which does not settle Ferdinand vs Ferdanand.'); add_src(upd_(FERD))
# marriages
fupd['F029'] = copy.deepcopy(fams['F029']); fupd['F029']['marriage']['date'] = fupd['F029']['marriage']['date'] or '5.3.1938'; fupd['F029']['sources'].append(S5)
fupd['F025'] = copy.deepcopy(fams['F025']); fupd['F025']['sources'].append(S5)
fupd['F026'] = copy.deepcopy(fams['F026']); fupd['F026']['marriage']['date'] = fupd['F026']['marriage']['date'] or '19.6.2004'; fupd['F026']['sources'].append(S5)
# Mabel's parents link and Cyril's parents link
fupd['F029']['sources'] = list(dict.fromkeys(fupd['F029']['sources']))

people_patch = {p['id']: p for p in newp.values()}; people_patch.update(upd)
fam_patch = dict(newf); fam_patch.update(fupd)
scan_meta = json.load(open(root/'deploy-bundle/data.json'))['scans']
label = f"Imported Dad\u2019s scan 5 (Gilbert\u2013Watson chart): {len(newp)} new people, {len(upd)} existing people updated"
print(label, '| new families', len(newf), '| updated families', len(fupd))
json.dump({'label': label, 'people': people_patch, 'families': fam_patch}, open(root/'edit-test/scan5_patch.json', 'w'), ensure_ascii=False, indent=1)
roots = {'henry_g': henry_g, 'furr': furr, 'je_w': je_w, 'sam_b': sam_b}
print('root ids', roots)
assert roots == {'henry_g': 'P107', 'furr': 'P111', 'je_w': 'P113', 'sam_b': 'P118'}, 'root ids differ from the ones pinned in tree.js / build_app.py'
if '--apply' in sys.argv:
    meta = [s for s in scan_meta if s['id'] == 5]
    assert meta, 'scan 5 metadata missing from deploy-bundle/data.json (run build_app.py first)'
    print(rpc('admin_apply_patch', {'p_secret': secret, 'p_label': label, 'p_people': people_patch, 'p_families': fam_patch, 'p_scans': {'5': meta[0]}}))
