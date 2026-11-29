"""Prepare the owner/founder photo for the Viztech Studios site.

Input : upload/FB_IMG_1795968906781.jpg (952x960 close-up selfie)
Output: public/founder.jpg (640x800, 4:5, gentle tone lift)

The studio page displays the photo as aspect-[4/5] (max 280px wide) and the
homepage strip as a 96px rounded square — 640x800 covers both at 2x DPR.
"""
from PIL import Image, ImageOps, ImageEnhance

SRC = "/home/z/my-project/upload/FB_IMG_1795968906781.jpg"
DST = "/home/z/my-project/public/founder.jpg"

im = Image.open(SRC)
im = ImageOps.exif_transpose(im).convert("RGB")
w, h = im.size  # 952x960

# --- Crop to 4:5, centered on the face (eyes sit around 75% of the height,
# face center around x=435). Keep the full height, trim the sides. ---
target_ratio = 4 / 5
crop_w = int(h * target_ratio)  # 768
face_cx = 435
x0 = max(0, min(w - crop_w, face_cx - crop_w // 2))
im = im.crop((x0, 0, x0 + crop_w, h))

# --- Gentle tone lift: the source was shot in a dark room. Keep it natural ---
im = ImageOps.autocontrast(im, cutoff=1)
im = ImageEnhance.Brightness(im).enhance(1.07)
im = ImageEnhance.Contrast(im).enhance(1.03)

# --- Resize to web size and save ---
im = im.resize((640, 800), Image.LANCZOS)
im.save(DST, "JPEG", quality=82, optimize=True, progressive=True)
print("saved", DST, im.size)
