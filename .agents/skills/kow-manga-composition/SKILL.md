---
name: kow-manga-composition
description: Plan or build editable King of Weebs manga effects, art layers, and reusable illustration presentation patterns.
---

# Editable manga compositions

Separate each composition into base color and texture, decorative effects, replaceable artwork, foreground graphics and typography, and interactive controls. Keep the latter in a semantic HTML reading and focus order. Scope decorative layers to a stacking context, keep them out of the tab order, and prevent them from intercepting input. Clip the art plane where intended and keep control focus indicators visible.

Use the composition guide to pick a technique, set its focus point and density, place the artwork, and test narrow and wide renders. Choose a presentation preset for character cutout, manga panel, card fan, product showcase, sketch showcase, scrapbook, or character reveal. Put parameters in the presentation or artwork record. Keep text in the document and the source image and its crop transform independent of surrounding effects.

Common mistakes include baked artwork, reused SVG IDs that resolve into another instance, decor covering focus rings, stretched art, noise competing with the product, and transformed ancestors changing the stacking context.

Accept when replacing or removing art exercises a documented presentation fallback, edits to texture or line density leave artwork intact, and screenshots preserve hierarchy and usable signup controls at both widths.

[Manga composition guide](../../../docs/MANGA-COMPOSITION-GUIDE.md) · [Asset management guide](../../../docs/ASSET-MANAGEMENT-GUIDE.md)
