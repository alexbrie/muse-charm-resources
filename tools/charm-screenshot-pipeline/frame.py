#!/usr/bin/env python3
"""Composite a 480x480 Charm screen screenshot into a rendered Charm bezel.

Usage: frame.py <screen.png> <out.png> [--scale 2] [--bg white|transparent]

Geometry measured from a real Muse Charm (Dec 2026): for a 480px screen the
black bezel is about 92px on every side (the screen is only ~72% of the body
width), screen corner radius about 124px, the camera is a semicircular notch
dipping into the top center of the screen, and the outer shell is closer to a
circle than a square (superellipse exponent ~2.7). No lanyard, no buttons,
no speaker holes on the front. Output is the device centered on white (or
transparent), ready for GitHub / social posts.
"""
import argparse, math
from PIL import Image, ImageDraw, ImageFilter

p = argparse.ArgumentParser()
p.add_argument("screen")
p.add_argument("out")
p.add_argument("--scale", type=int, default=2)
p.add_argument("--bg", choices=["white", "transparent"], default="white")
# Device-matched defaults measured from a real Charm photo:
# fat bezel ~19% of screen width, outer radius = screen radius + bezel.
p.add_argument("--bezel", type=int, default=92)
p.add_argument("--screen-radius", type=int, default=124)
p.add_argument("--notch", action="store_true", default=True)
p.add_argument("--no-notch", dest="notch", action="store_false")
# Outer outline closer to a circle than a square:
# superellipse exponent ~2.7, just fuller than a pure ellipse.
p.add_argument("--outer-n", type=float, default=2.7)
a = p.parse_args()
S = a.scale

screen = Image.open(a.screen).convert("RGB")
if screen.size != (480, 480):
    screen = screen.resize((480, 480), Image.LANCZOS)
screen = screen.resize((480 * S, 480 * S), Image.LANCZOS)

# Geometry (in 1x units, multiplied by S when drawing)
bezel = a.bezel
body = 480 + 2 * bezel
pad_x, pad_top, pad_bottom = 90, 90, 90   # room for shadow
W, H = body + 2 * pad_x, body + pad_top + pad_bottom
bx, by = pad_x, pad_top            # body top-left
sx, sy = bx + bezel, by + bezel    # screen top-left
cx = W // 2

def sc(v):
    return int(round(v * S))

def squircle(cx_, cy_, half, n=None, steps=240):
    n = a.outer_n if n is None else n
    # Superellipse outline: flatter sides, fuller corners than a rounded rect.
    pts = []
    for i in range(steps):
        t = 2 * math.pi * i / steps
        c, sn = math.cos(t), math.sin(t)
        x = cx_ + half * math.copysign(abs(c) ** (2 / n), c)
        y = cy_ + half * math.copysign(abs(sn) ** (2 / n), sn)
        pts.append((sc(x), sc(y)))
    return pts

img = Image.new("RGBA", (sc(W), sc(H)),
                (255, 255, 255, 255) if a.bg == "white" else (0, 0, 0, 0))
d = ImageDraw.Draw(img, "RGBA")

# Soft shadow under body
shadow = Image.new("RGBA", img.size, (0, 0, 0, 0))
sd = ImageDraw.Draw(shadow)
sd.polygon(squircle(bx + body / 2, by + body / 2 + 20, body / 2 - 4),
           fill=(0, 0, 0, 90))
img.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(sc(18))))
d = ImageDraw.Draw(img, "RGBA")

# Body: glossy black shell.
# No lanyard and no buttons.
# Outer shell: superellipse, closer to a circle than a square.
d.polygon(squircle(bx + body / 2, by + body / 2, body / 2),
          fill=(16, 16, 20, 255), outline=(105, 105, 115, 255), width=sc(3))
d.line(squircle(bx + body / 2, by + body / 2, body / 2 - 7) +
       [squircle(bx + body / 2, by + body / 2, body / 2 - 7)[0]],
       fill=(58, 58, 66, 255), width=sc(2), joint="curve")

# Screen, masked to its corner radius
mask = Image.new("L", screen.size, 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle([0, 0, screen.size[0] - 1, screen.size[1] - 1],
                     radius=sc(a.screen_radius), fill=255)
img.paste(screen, (sc(sx), sc(sy)), mask)
d = ImageDraw.Draw(img, "RGBA")

# Camera notch dipping into the screen's top edge, lens inside it.
cam_cx, cam_cy = cx, (sy if a.notch else by + bezel // 2)
if a.notch:
    d.ellipse([sc(cam_cx - 36), sc(sy - 36), sc(cam_cx + 36), sc(sy + 36)],
              fill=(8, 8, 10, 255))
else:
    d.ellipse([sc(cam_cx - 20), sc(by + 4), sc(cam_cx + 20), sc(by + 40)],
              fill=(8, 8, 10, 255))
d.ellipse([sc(cam_cx - 10), sc(cam_cy - 10), sc(cam_cx + 10), sc(cam_cy + 10)],
          fill=(28, 32, 44, 255), outline=(70, 78, 96, 255), width=sc(2))
d.ellipse([sc(cam_cx - 4), sc(cam_cy - 4), sc(cam_cx + 4), sc(cam_cy + 4)],
          fill=(10, 14, 24, 255))

# Glass highlight, very subtle diagonal sheen clipped to the screen
sheen = Image.new("RGBA", img.size, (0, 0, 0, 0))
shd = ImageDraw.Draw(sheen)
shd.polygon([(sc(sx + 40), sc(sy + 480)), (sc(sx + 300), sc(sy)),
             (sc(sx + 430), sc(sy)), (sc(sx + 170), sc(sy + 480))],
            fill=(255, 255, 255, 14))
clip = Image.new("L", img.size, 0)
cd = ImageDraw.Draw(clip)
cd.rounded_rectangle([sc(sx), sc(sy), sc(sx + 480), sc(sy + 480)],
                     radius=sc(a.screen_radius), fill=255)
sheen.putalpha(Image.composite(sheen.split()[3], Image.new("L", img.size, 0), clip))
img.alpha_composite(sheen)

img.convert("RGB" if a.bg == "white" else "RGBA").save(a.out)
print(f"{a.out}: {img.size[0]}x{img.size[1]}")
