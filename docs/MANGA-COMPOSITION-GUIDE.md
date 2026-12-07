# Editable manga composition

## Layer order

| Layer | Owns | Implementation notes |
| --- | --- | --- |
| Base | Paper and ink fields, texture, section background | Define paint roles using CSS custom properties. Keep text contrast stable when texture changes. |
| Effects | Speed lines, dots, impact motifs, expressive edges | Use small CSS/SVG treatments within an isolated section art plane. Keep effects independent of artwork sources and exclude decorative markup from interaction and accessibility. |
| Artwork | Character cutouts, cards, sketches, product visuals | Source belongs to the artwork record. Use aspect-ratio bounds and independent focal, crop, and placement controls. |
| Foreground | Live typography, speech bubbles, panel borders, front effects | Use HTML for words and CSS/SVG for the treatment. Preserve reading order, wrapping, and color contrast. |
| Functional | Form, feedback, controls | Use semantic elements in normal document order. Keep controls and focus rings beyond decorative clipping and pointer interception. |

Use grid or flex for readable content. Use absolute positioning within the art plane for overlap. Set the local stacking order at the panel boundary and verify transformed children, masks, filters, and positioned ancestors do not accidentally change focus or paint order. Name SVG definitions uniquely for repeated inline instances. Preserve externally referenced IDs during optimization.

## Techniques

| Effect | Implementation decision and check |
| --- | --- |
| Radial speed lines | Use a reusable SVG view box with sparse paths or polygons radiating toward a configurable focal point. Fade or mask near text and the art subject. Compose a different center at narrow widths when needed. |
| Directional speed lines | Use a repeatable CSS pattern for simple lines or a seeded set of SVG strokes or wedges. Choose angle, length, and density based on movement and available negative space. |
| Halftones and screentones | Use CSS radial gradients or an SVG pattern for uniform dots, hatch, or ink planes. Set dot size, pitch, angle and opacity independently. Check moiré at device scale and reduce density when the effect interferes with text. |
| Comic impact burst | Define an SVG polygon or path around the moment with an independent outline. Keep the foreground text live. Use restrained contrast around form controls. |
| Ink splatters and brush strokes | Use small curated vector paths or licensed raster textures where fine detail warrants it. Use reproducible shapes, restrict bounds, and keep them hidden from assistive technology when decorative. |
| Paper and torn edges | Use a subtle texture and a separate edge SVG or mask. Scope the mask to the relevant layer so text and focus remain visible. Use CSS gradients only when they reproduce a needed graphic treatment. |
| Diagonal panels and offset shadows | Clip the art plane with CSS clip-path or an SVG shape. Paint the border and deliberately offset solid shadow on separate layers. Keep fluid content clear of the diagonal seam. |
| Speech bubbles and silhouettes | Draw bubble and tail as a scalable treatment with live HTML copy. Use a separately owned silhouette or a mask derived from approved alpha when its publication is authorized. Keep placeholders intentional. |

## Presentation patterns

- **Character cutout** uses preserved transparency, a clear focal point, and replaceable image geometry.
- **Manga panel** frames a rectangular image within a clip area and paints border/effects independently.
- **Card fan** assigns one source to each card and uses per-position rotation, overlap, and order. Use a reduced overlap or fewer visible cards at narrow widths when details are otherwise lost.
- **Product showcase** reserves space for the pack or cards, supports intentional contain framing, and shows the product at a readable scale.
- **Sketch showcase** uses a paper plane and a distinct media slot so the original sketch stays independent of paper texture or annotations.
- **Scrapbook** composes bounded art slots and paper pieces with intentional overlaps, keeping editorial reading order in HTML.
- **Character reveal** preserves a stable art slot across covered and revealed states. Keep the signup action available, give essential information a stationary equivalent, and publish only approved files.

Compare wide and narrow captures with the reference. Swap in a contrasting aspect ratio, remove the layer, and check effects, legibility, focus, and layout again. Turn individual layers off during review to diagnose paint order and resizing.

[Asset management](ASSET-MANAGEMENT-GUIDE.md) · [Technical references](../references/REFERENCE-INDEX.md#creative-frontend-engineering)
