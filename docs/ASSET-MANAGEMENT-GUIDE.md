# Artwork management

Use `assets/originals/` for received source files and `assets/optimized/` for reproducible derivatives when artwork arrives. Keep licensed, embargoed, or working material under the appropriate project storage. Limit the eventual delivered public assets to approved derivatives.

## Recommended artwork record

The future brief determines the file format and validation mechanism. Keep a stable artwork ID so file replacement is a content edit.

| Field | Purpose |
| --- | --- |
| `source` | Path to the approved derivative or processed asset reference. Keep source attribution and licensing in the inventory. |
| `alt` | Accessible purpose in context. Use an empty value for redundant decorative art. |
| `preset` | Presentation pattern such as cutout, panel, card fan, product showcase, sketch, scrapbook, or reveal. |
| `scale`, `x`, `y` | Presentation scale and normalized placement offsets. Define units consistently in the future schema. |
| `focalPoint` and `crop` | Normalized point of interest and intended frame behavior, such as contain or controlled cover. |
| `desktop`, `mobile` | Overrides for approved placement, focal point, scale, or crop. Use a mobile variant only when it requires different artwork. |
| `status` | Publication or reveal state to keep unavailable and unpublished files outside delivered paths. |
| `sketch`, `video`, `poster` | Optional approved related material. Provide a poster and static state if a video is approved in the brief. |

Use lower-case descriptive filenames with stable IDs or revisioned filename stems. Preserve color profiles and alpha as needed during import and compare a sample after processing. Generate only responsive sizes the target layout needs. Use WebP or AVIF when the size/quality comparison supports it. Provide intrinsic dimensions and appropriate responsive image hints. Use a full-resolution source for archival editing.

## Owner workflow

1. Record the new original, rights, release state, dimensions, and required visible region.
2. Generate or import approved derivatives under a versioned filename and update the artwork record. Pick the closest presentation preset.
3. Check wide and narrow preview renders. Adjust the focal point or an explicit breakpoint override if clipping becomes distracting.
4. Test missing or withheld artwork. Prefer an approved sketch or poster, omit the media slot gracefully, or use a planned neutral composition that retains text and function.
5. Publish only after verifying approved artwork, alt text, and the screenshots relevant to the slot. Leave prior source files available for restoration.

Never upscale a low-resolution derivative to replace the original. Keep aspect ratio and preserve alpha edges. Confirm optimizer output visually before using it, especially SVGs with reused masks, patterns, external references, or functional IDs.

[Manga composition](MANGA-COMPOSITION-GUIDE.md) · [Testing strategy](TESTING-STRATEGY.md)
