Portfolio refresh — files and application notes

I checked the current main branch of SGeekSat/Portfolio.

The visual refresh CSS and scroll-reveal JavaScript are ALREADY present in the repository's current styles.css and script.js:
- styles.css includes the 2026 pastel visual refresh, layered hero aura, gradients, card depth, dark-mode styling, mobile adjustments and reduced-motion support.
- script.js includes IntersectionObserver-based scroll reveals and preserves the existing project filters, mobile navigation and theme toggle.

So those two files do not need to be replaced again. The only outstanding copy change is the hero headline and supporting sentence in index.html.

Apply index.html.patch from the repository root, or make the two-line replacement manually. The résumé link in the current index.html already points to:
assets/Surat%20Satsangi%20Resume.pdf

No phone number is added to the public portfolio by this patch.
