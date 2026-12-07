# Architecture options for the future brief

Prepare a mostly static, content-led site. The full brief determines the stack, CMS, signup implementation, and host. No production option has been committed.

| Decision | Preferred candidate | When to choose another option |
| --- | --- | --- |
| Page and component structure | Astro with TypeScript, static output, and HTML/CSS/SVG effects. Keep section and artwork data independent of presentation. | Plain static HTML/CSS is sufficient if reuse and structured content are minimal. React islands are useful for genuinely stateful interactions that benefit from a component runtime. |
| Content and artwork | Versioned JSON, YAML, or Astro build-time content collections with validation and stable artwork IDs. Use Astro image processing or an offline Sharp workflow for appropriately sized derivatives. | Keystatic can give the owner a structured editing UI if file updates are a recurring barrier. Evaluate local, GitHub, or cloud editing against its integration, credentials, hosting, and operational costs before committing. |
| Motion | Native CSS for simple interaction and authored accents. | Motion for coordinated state, gestures, or sequenced transitions when it reduces implementation cost. Revisit deeper scroll orchestration or 3D only when a confirmed interaction merits it. |
| Email and download | Evaluate Kit's current embed options and incentive email with the supplied download and approved opt-in behavior. This path can reduce backend ownership. | A server-side provider integration can preserve bespoke form UI and explicit response handling when the embed falls short. It adds secret storage, validation, abuse handling, retry, and error observability. Verify actual provider success, duplicate and confirmation semantics before choosing. |
| Hosting | Vercel is a candidate for static delivery or a narrowly scoped server endpoint. | Another static host can suit a purely static page. Compare terms for this project, domains, preview controls, environment variable handling, diagnostics, and ongoing costs after the brief. |

## Signup and handoff decisions for later

Confirm the offer, consent and opt-in model, whether the print-and-play file is delivered by email or confirmation redirect, where the file lives, and who can change it. An eventual integration must distinguish received, confirmed, already subscribed, and delivery states where the provider exposes them. Maintain a local mock boundary for browser tests and a straightforward owner editing guide for artwork, text, reveal status, and the downloadable version. Keep credentials server-side if the chosen integration requires them.

[Astro islands](https://docs.astro.build/en/concepts/islands/) · [Content collections](https://docs.astro.build/en/guides/content-collections/) · [Astro images](https://docs.astro.build/en/guides/images/) · [Motion](https://motion.dev/) · [Keystatic](https://keystatic.com/) · [Kit API](https://developers.kit.com/) · [Kit confirmation email](https://help.kit.com/en/articles/2502655-the-confirmation-email) · [Vercel](https://vercel.com/docs)
