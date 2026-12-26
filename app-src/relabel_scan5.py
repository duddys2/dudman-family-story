import json, sys, copy, re, urllib.request, pathlib
root = pathlib.Path('/workspace/family-tree')
cfg = json.load(open(root/'deploy-secrets/supabase.json')); secret = open(root/'deploy-secrets/admin_secret').read().strip()
def rpc(fn, payload):
    req = urllib.request.Request(f"{cfg['url']}/rest/v1/rpc/{fn}", data=json.dumps(payload).encode(), headers={'apikey': cfg['publishable_key'], 'Content-Type': 'application/json'})
    return json.loads(urllib.request.urlopen(req, timeout=120).read() or 'null')
state = rpc('admin_get_state', {'p_secret': secret})['data']
pat = re.compile(r"Dad(?:'|\u2019)s scan 5")
NEW = "Mum\u2019s scan 5"
def fix(o):
    s = json.dumps(o, ensure_ascii=False)
    s2 = pat.sub(NEW, s)
    return (json.loads(s2), s2 != s)
pp, ff = {}, {}
for p in state['people']:
    n, ch = fix(p)
    if ch: pp[p['id']] = n
for f in state['families']:
    n, ch = fix(f)
    if ch: ff[f['id']] = n
s5 = [s for s in state['scans'] if str(s['id']) == '5'][0]
s5n = copy.deepcopy(s5)
s5n['title'] = 'Scan 5: the "GILBERT \u2013 WATSON FAMILY" chart (from Mum, Hilary Tims n\u00e9e Gilbert)'
s5n['desc'] = "Sent in by Keith's mum, Hilary Tims (n\u00e9e Gilbert). " + re.sub(r"^Sent in by.*?\)\. ", "", s5['desc'])
s5n['html'] = pat.sub(NEW, s5n.get('html') or '')
print('people', len(pp), 'families', len(ff)); print(s5['title'], '|', s5['desc'][:200])
other = [s['title'] for s in state['scans'] if str(s['id'])!='5']; print(other)
if '--apply' in sys.argv:
    label = "Scan 5 (Gilbert\u2013Watson chart) re-attributed to Mum, Hilary Tims (n\u00e9e Gilbert), at Keith's request"
    r = rpc('admin_apply_patch', {'p_secret': secret, 'p_label': label, 'p_people': pp, 'p_families': ff, 'p_scans': {'5': s5n}}); print(r)
