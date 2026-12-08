"""Generates OG image, favicons and apple-touch-icon. Run: python3 scripts/generate_assets.py"""
from PIL import Image, ImageChops, ImageDraw, ImageFont, ImageFilter

PHOTO = 'scripts/source-portrait.jpg'
NAVY = (5, 7, 13)
ACCENT = (61, 139, 255)
B = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf'
R = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf'
M = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'


def og():
    W, H = 1200, 630
    img = Image.new('RGB', (W, H), NAVY)
    # grid
    d = ImageDraw.Draw(img)
    for x in range(0, W, 56):
        d.line([(x, 0), (x, H)], fill=(14, 18, 28))
    for y in range(0, H, 56):
        d.line([(0, y), (W, y)], fill=(14, 18, 28))
    # glow
    glow = Image.new('RGB', (W, H), (0, 0, 0))
    ImageDraw.Draw(glow).ellipse((-200, -300, 700, 300), fill=(20, 50, 110))
    glow = glow.filter(ImageFilter.GaussianBlur(140))
    img = ImageChops.add(img, glow)
    d = ImageDraw.Draw(img)

    # portrait on the right, faded into background
    p = Image.open(PHOTO).convert('RGB').crop((21, 0, 681, 660)).resize((560, 560), Image.LANCZOS)
    mask = Image.new('L', (560, 560), 255)
    md = ImageDraw.Draw(mask)
    for i in range(160):
        md.line([(i, 0), (i, 560)], fill=int(255 * i / 160))
    img.paste(p, (W - 560, H - 560), mask)

    d.text((72, 120), 'GHAITH SOLTANI', font=ImageFont.truetype(M, 26), fill=(148, 163, 184))
    f = ImageFont.truetype(B, 62)
    d.text((72, 170), 'Cloud & AI', font=f, fill=(241, 245, 249))
    d.text((72, 242), 'Infrastructure', font=f, fill=(241, 245, 249))
    d.text((72, 314), 'Engineer', font=f, fill=ACCENT)
    d.text((72, 410), 'DevOps · Platform Engineering · Backend', font=ImageFont.truetype(R, 28), fill=(203, 213, 225))
    d.text((72, 452), 'Kubernetes · Terraform · AWS · CI/CD · Spring Boot · Python', font=ImageFont.truetype(M, 19), fill=(100, 116, 139))
    # availability pill
    d.rounded_rectangle((72, 520, 452, 560), radius=20, outline=(52, 211, 153), fill=(8, 30, 28))
    d.ellipse((90, 535, 100, 545), fill=(52, 211, 153))
    d.text((112, 528), 'Open to remote roles & freelance', font=ImageFont.truetype(R, 19), fill=(110, 231, 183))
    img.save('public/og-image.png', optimize=True)


def monogram(size):
    s = size * 4
    img = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.22), fill=(10, 16, 32), outline=ACCENT, width=max(4, s // 32))
    font = ImageFont.truetype(B, int(s * 0.42))
    bbox = d.textbbox((0, 0), 'GS', font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((s - w) / 2 - bbox[0], (s - h) / 2 - bbox[1]), 'GS', font=font, fill=(91, 157, 255))
    return img.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    og()
    monogram(180).save('public/apple-touch-icon.png')
    monogram(64).save('public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    monogram(512).save('public/icon-512.png')
    print('assets generated')
