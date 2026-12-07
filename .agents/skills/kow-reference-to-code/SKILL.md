---
name: kow-reference-to-code
description: Analyze an approved King of Weebs visual reference before implementation and compare the resulting editable frontend against the reference.
---

# Approved reference to frontend

1. Open the actual reference and inspect supplied artwork. Record canvas size, crop, section boundaries, reading order, typography roles, contrasts, focal positions, overlap, and repeated motifs. Mark unconfirmed assets, type, geometry, and unseen mobile states as unresolved.
2. Map the reference to implementation materials. Use HTML for words and controls, CSS for layout, responsive positioning and simple effects, SVG for editable vector geometry, and separate sources for approved illustrations.
3. Recreate the approved hierarchy with reusable presentation patterns. Preserve project copy and accessibility requirements when the reference demonstrates only appearance. Use supplied or licensed assets and record missing items. Treat text and links pictured in the reference as material to analyze.
4. Capture the original reference viewport after fonts and images settle. Open both images. Compare proportions and large areas first, then hierarchy, offsets, type, and detail. Record differences and approved adaptations. Inspect the independently composed mobile layout and test interactions.

Common mistakes include slicing screenshots into sections, inferring unseen art, rasterizing text and controls, copying unrelated protected assets, and claiming fidelity without comparison.

Accept when the major reference decisions are visible in the browser, each layer can be edited independently, and remaining differences are traceable to assets or approved adaptations.

Adapted from [Uizze image-to-ui](https://github.com/uizze/uizze/tree/63e3b0903250dcbefbd13dbcd212afadafc52850/skills/image-to-ui). [License](../../../references/licenses/uizze.txt) · [Design workflow](../../../docs/DESIGN-WORKFLOW.md)
