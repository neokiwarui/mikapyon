import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

T = sys.argv[1]  # theme dir
OUT = os.path.join(T, 'preview')
os.makedirs(OUT, exist_ok=True)
F_IPA = '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'
F_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
F_MONO = '/usr/share/fonts/truetype/freefont/FreeMonoBold.ttf'
PLUM = (89, 74, 92)


def rmask(w, h, r):
    m = Image.new('L', (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), radius=r, fill=255)
    return m


def paste_rounded(base, img, x, y, w, h, r, shadow=True):
    im = Image.open(img).convert('RGBA').resize((w, h), Image.LANCZOS)
    if shadow:
        sh = Image.new('RGBA', base.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).rounded_rectangle((x + 4, y + 10, x + w + 4, y + h + 10), radius=r, fill=(90, 60, 80, 45))
        sh = sh.filter(ImageFilter.GaussianBlur(10))
        base.alpha_composite(sh)
    base.paste(im, (x, y), rmask(w, h, r))


def status_bar(d, img, dark=PLUM):
    d.text((150, 62), '9:41', font=ImageFont.truetype(F_BOLD, 52), fill=dark)
    d.rounded_rectangle((470, 34, 850, 140), radius=53, fill=(0, 0, 0))
    # battery
    d.rounded_rectangle((1080, 72, 1170, 114), radius=12, outline=dark, width=5)
    d.rounded_rectangle((1089, 81, 1150, 105), radius=6, fill=dark)
    d.rounded_rectangle((1174, 85, 1182, 101), radius=3, fill=dark)
    for k, hgt in enumerate([14, 22, 30, 38]):
        d.rounded_rectangle((960 + k * 20, 112 - hgt, 972 + k * 20, 112), radius=3, fill=dark)


def home():
    base = Image.open(f'{T}/wallpapers/home_01_notebook.png').convert('RGBA')
    d = ImageDraw.Draw(base)
    status_bar(d, base)
    xs = [110, 410, 710, 1010]
    S = 200
    R = 46
    # medium widget
    paste_rounded(base, f'{T}/widgets/medium_title.png', 110, 250, 1100, 514, 70)
    icons = sorted(os.listdir(f'{T}/icons'))
    pick = ['02_messages', '03_line', '04_camera', '05_photos',
            '16_instagram', '15_youtube', '13_music', '09_calendar',
            '12_goodnotes', '41_diary', '28_money', '23_weather',
            '22_maps', '38_train', '21_shopping', '06_settings']
    y0 = 840
    for k, name in enumerate(pick):
        x = xs[k % 4]; y = y0 + (k // 4) * 270
        paste_rounded(base, f'{T}/icons/{name}.png', x, y, S, S, R)
    # small widget + tab icons
    yw = y0 + 4 * 270
    paste_rounded(base, f'{T}/widgets/small_polaroid_pink.png', 110, yw, 500, 500, 70)
    tabs = sorted(os.listdir(f'{T}/icons_tab'))
    for k, t in enumerate(['01_note.png', '05_study.png']):
        paste_rounded(base, f'{T}/icons_tab/{t}', xs[2 + k], yw, S, S, R)
    for k, t in enumerate(['art_05_red.png', 'art_04_stars.png']):
        paste_rounded(base, f'{T}/icons_art/{t}', xs[2 + k], yw + 300, S, S, R)
    # page dots
    d.ellipse((636, 2440, 652, 2456), fill=(89, 74, 92, 200))
    d.ellipse((668, 2440, 684, 2456), fill=(89, 74, 92, 90))
    # dock
    dock = Image.new('RGBA', base.size, (0, 0, 0, 0))
    ImageDraw.Draw(dock).rounded_rectangle((40, 2500, 1280, 2790), radius=120, fill=(255, 255, 255, 120))
    blurred = base.filter(ImageFilter.GaussianBlur(30))
    m = rmask(1240, 290, 120)
    base.paste(blurred.crop((40, 2500, 1280, 2790)), (40, 2500), m)
    base.alpha_composite(dock)
    for k, name in enumerate(['01_phone', '07_safari', '08_mail', '13_music']):
        paste_rounded(base, f'{T}/icons/{name}.png', xs[k], 2545, S, S, R)
    d = ImageDraw.Draw(base)
    d.rounded_rectangle((500, 2826, 820, 2840), radius=7, fill=(40, 30, 40))
    base.convert('RGB').save(f'{OUT}/preview_home.png', optimize=True)
    return base


def lock():
    base = Image.open(f'{T}/wallpapers/lock_01_cover.png').convert('RGBA')
    d = ImageDraw.Draw(base)
    status_bar(d, base)
    f_date = ImageFont.truetype(F_IPA, 64)
    txt = '12月15日 火曜日'
    w = d.textlength(txt, font=f_date)
    d.text(((1320 - w) / 2, 300), txt, font=f_date, fill=PLUM)
    f_time = ImageFont.truetype(F_BOLD, 330)
    t = '9:41'
    w = d.textlength(t, font=f_time)
    # pink offset shadow like the notebook title
    d.text(((1320 - w) / 2 + 12, 400 + 12), t, font=f_time, fill=(232, 195, 213))
    d.text(((1320 - w) / 2, 400), t, font=f_time, fill=PLUM)
    for cx in (190, 1130):
        d.ellipse((cx - 80, 2580, cx + 80, 2740), fill=(60, 50, 60, 150))
    # flashlight & camera glyph hints
    d.rounded_rectangle((175, 2620, 205, 2700), radius=8, outline='white', width=6)
    d.rounded_rectangle((1090, 2635, 1170, 2690), radius=12, outline='white', width=6)
    d.ellipse((1115, 2647, 1145, 2677), outline='white', width=5)
    d.rounded_rectangle((500, 2826, 820, 2840), radius=7, fill=(40, 30, 40))
    base.convert('RGB').save(f'{OUT}/preview_lock.png', optimize=True)
    return base


def framed(img, scale=0.36):
    w, h = int(1320 * scale), int(2868 * scale)
    im = img.convert('RGB').resize((w, h), Image.LANCZOS)
    pad = 16
    fr = Image.new('RGBA', (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    ImageDraw.Draw(fr).rounded_rectangle((0, 0, w + pad * 2 - 1, h + pad * 2 - 1), radius=78, fill=(52, 44, 54))
    fr.paste(im, (pad, pad), rmask(w, h, 64))
    return fr


h = home(); lk = lock()
# combined sheet
W, H = 1320, 1220
sheet = Image.open(f'{T}/wallpapers/home_02_gingham.png').convert('RGBA').crop((0, 300, 1320, 300 + H))
veil = Image.new('RGBA', sheet.size, (251, 244, 248, 120)); sheet.alpha_composite(veil)
a, b = framed(lk), framed(h)
sheet.alpha_composite(a, (120, 110)); sheet.alpha_composite(b, (1320 - 120 - b.width, 110))
d = ImageDraw.Draw(sheet)
f = ImageFont.truetype(F_MONO, 40)
t = "Mika's iPhone theme"
w = d.textlength(t, font=f)
d.text(((W - w) / 2 + 3, 40 + 3), t, font=f, fill=(232, 195, 213))
d.text(((W - w) / 2, 40), t, font=f, fill=PLUM)
sheet.convert('RGB').save(f'{OUT}/preview_overview.png', optimize=True)
print('ok')
