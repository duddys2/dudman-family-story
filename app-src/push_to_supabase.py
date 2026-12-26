#!/usr/bin/env python3
"""Rebuild the app and push it to Supabase, WITHOUT overwriting edits made by Keith and Alan in the app.

  python3 push_to_supabase.py              rebuild, then push the app bundle, config and scans always;
                                           push the family DATA only if nobody has edited it online since the last sync
                                           (otherwise the data push is skipped with a notice).
  python3 push_to_supabase.py --pull       copy the live (edited) dataset into data/people.json + data/families.json
                                           (old files are backed up), so the local/offline build and future pushes include the edits.
                                           Run this before changing the local data by hand.
  python3 push_to_supabase.py --force-data push the local data even though online edits exist. THIS DISCARDS THOSE EDITS
                                           (the edit log is kept, but Undo will refuse for changes that are no longer applied).
  python3 push_to_supabase.py --reset-users --really   set both real accounts back to 'admin' + must change password.
                                           Never run this casually: they may already have set their own passwords.

Needs /workspace/family-tree/deploy-secrets/admin_secret (kept only on this box, never in the repo).
"""
import json, base64, sys, subprocess, urllib.request, pathlib, shutil, time
root = pathlib.Path('/workspace/family-tree')
cfg = json.load(open(root/'deploy-secrets/supabase.json'))
secret = open(root/'deploy-secrets/admin_secret').read().strip()
sync_file = root/'deploy-secrets/last_sync.json'

def rpc(fn, payload):
    req = urllib.request.Request(f"{cfg['url']}/rest/v1/rpc/{fn}", data=json.dumps(payload).encode(),
        headers={'apikey': cfg['publishable_key'], 'Content-Type': 'application/json'}, method='POST')
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read() or 'null')

def last_synced():
    try: return json.load(open(sync_file))['max_log_id']
    except Exception: return 0
def set_synced(n): json.dump({'max_log_id': n, 'at': time.strftime('%Y-%m-%d %H:%M:%S')}, open(sync_file, 'w'))

if '--reset-users' in sys.argv:
    if '--really' not in sys.argv:
        sys.exit('Refusing: this resets BOTH real accounts to password "admin". Re-run with --reset-users --really if you truly mean it.')
    for u in ['Keith Dudman', 'Alan Dudman']:
        print(rpc('admin_reset_user', {'p_secret': secret, 'p_username': u, 'p_password': 'admin', 'p_must_change': True}))
    sys.exit(0)

state = rpc('admin_get_state', {'p_secret': secret})

if '--pull' in sys.argv:
    stamp = time.strftime('%Y%m%d-%H%M%S')
    bk = root/'data'/f'backup-{stamp}'; bk.mkdir()
    for f in ['people.json', 'families.json']: shutil.copy(root/'data'/f, bk/f)
    json.dump(state['data']['people'], open(root/'data/people.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    json.dump(state['data']['families'], open(root/'data/families.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    set_synced(state['max_log_id'])
    print(f"pulled {len(state['data']['people'])} people, {len(state['data']['families'])} families; old files in {bk}")
    print('NOTE: data/family.ged and transcription.md are not regenerated from edits.')
    sys.exit(0)

subprocess.run([sys.executable, str(root/'app-src/build_app.py')], check=True)
data = json.load(open(root/'deploy-bundle/data.json', encoding='utf-8'))
bundle = json.load(open(root/'deploy-bundle/bundle.json', encoding='utf-8'))
config = json.load(open(root/'deploy-bundle/config.json', encoding='utf-8'))

edited = state['max_log_id'] > last_synced()
if edited and '--force-data' not in sys.argv:
    print(f"SKIPPED the family data push: {state['max_log_id'] - last_synced()} online edit-log entries exist that this box has not pulled.")
    print("  Run with --pull first (to bring the edits into data/*.json), or --force-data to overwrite them.")
else:
    print(rpc('admin_put_content', {'p_secret': secret, 'p_key': 'data', 'p_data': data}))
    set_synced(state['max_log_id'])
print(rpc('admin_put_content', {'p_secret': secret, 'p_key': 'config', 'p_data': config}))
print(rpc('admin_put_content', {'p_secret': secret, 'p_key': 'bundle', 'p_data': bundle}))
for n in range(1, 6):
    b64 = base64.b64encode(open(root/f'app-src/scan{n}.jpg', 'rb').read()).decode()
    print(rpc('admin_put_scan', {'p_secret': secret, 'p_n': n, 'p_mime': 'image/jpeg', 'p_b64': b64}))
print('done')
