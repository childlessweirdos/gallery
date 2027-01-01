#!/bin/sh
# Full-sheet JPEGs from the print masters. No crop, no resize, no recolor.
# Gallery previews are a smaller copy for the walking row only.
set -eu
cd "$(dirname "$0")/.."
mkdir -p public/art public/art/gallery

for name in d-953 guqin for-dexter jet-set-overspray too-shear bot-boop gachapon-traveler bubble-matic ground-ball its-a-limited-edition listening-party same-sorta so-youve-arrived echo-my-location oh-my-paper-stars mind-the-void thoughts-in-bloom emi-glamour-or-bed-head its-kind-of-a-glow-up gonna-pout-about-it just-cut-to-the-cheese please-adjust-your-set between-the-cards adjustments-are-possible i-didnt-anticipate-finger-pistols both-directions-blow-your-mind presence-under-the-tree a-king-of-sorts sign-says-open encroaching-winter lab-rats did-i-pack-a-towel the-situation-escalates we-grow-at-our-own-pace full-service ru-ru-rumi-roulette momo-the-panda-you-need-something one-punch-is-enough out-fox-a-fox being-yourself-without-a-net why-are-you-like-this a-three-ring-situation sneak-attack a-touch-of-pittsburgh-winter i-never-go-without-it sparkle-and-shine sani-tea lemon-lime-and-shine tying-one-off-for-26 100-acre-sleepover burger-and-a-trim flapper-and-martini mark-antony-and-cleopatra the-creed-of-the-assassin the-lord-and-the-lady; do
  sips -s format jpeg -s formatOptions 90 \
    "masters/${name}.tif" \
    --out "public/art/${name}.jpg"
  sips -s format jpeg -s formatOptions 72 --resampleHeightWidthMax 960 \
    "masters/${name}.tif" \
    --out "public/art/gallery/${name}.jpg"
done
