"""Build an iOS configuration profile (.mobileconfig) that adds home-screen icons (web clips).

usage: python3 make_profile.py <spec.json> <out.mobileconfig>
spec: {"name": "...", "id": "reverse.dns.id", "clips": [{"label", "url", "icon", "fullscreen"}]}
"""
import io, json, plistlib, sys, uuid
from PIL import Image

ICON_PX = 400  # Apple recommends a square PNG no larger than 400x400


def icon_bytes(path):
    im = Image.open(path).convert('RGB').resize((ICON_PX, ICON_PX), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'PNG', optimize=True)
    return buf.getvalue()


def build(spec):
    ns = uuid.uuid5(uuid.NAMESPACE_DNS, spec['id'])
    clips = []
    for k, c in enumerate(spec['clips']):
        cid = f"{spec['id']}.clip{k:02d}"
        clip = {
            'PayloadType': 'com.apple.webClip.managed',
            'PayloadVersion': 1,
            'PayloadIdentifier': cid,
            'PayloadUUID': str(uuid.uuid5(ns, cid)).upper(),
            'PayloadDisplayName': c['label'],
            'Label': c['label'],
            'URL': c['url'],
            'Icon': icon_bytes(c['icon']),
            'IsRemovable': True,
            'Precomposed': True,
            'FullScreen': bool(c.get('fullscreen', False)),
        }
        if clip['FullScreen']:
            clip['IgnoreManifestScope'] = True
        clips.append(clip)
    return {
        'PayloadType': 'Configuration',
        'PayloadVersion': 1,
        'PayloadIdentifier': spec['id'],
        'PayloadUUID': str(uuid.uuid5(ns, spec['id'] + '.profile')).upper(),
        'PayloadDisplayName': spec['name'],
        'PayloadDescription': spec.get('description', ''),
        'PayloadRemovalDisallowed': False,
        'PayloadContent': clips,
    }


if __name__ == '__main__':
    spec = json.load(open(sys.argv[1], encoding='utf-8'))
    with open(sys.argv[2], 'wb') as f:
        plistlib.dump(build(spec), f, fmt=plistlib.FMT_XML)
    print(sys.argv[2], len(spec['clips']), 'icons')
