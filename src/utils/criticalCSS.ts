/**
 * Critical above-the-fold CSS. Mirrors the inline <style> block in index.html,
 * which carries only the tokens and base type needed for first paint.
 * Everything else ships in the route CSS.
 */
export const criticalCSS = `
:root{--bg:#F5F2EA;--ink:#1B1B18;--muted:#5E5A52;--accent:#157A50}
[data-theme=dark]{--bg:#141A17;--ink:#ECEAE2;--muted:#8A9690;--accent:#5FCB95}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{background-color:var(--bg);color:var(--ink);font-family:'Inter',system-ui,sans-serif;line-height:1.6;font-size:1.0625rem;text-align:left}
h1,h2,h3,h4{font-family:'Fraunces',Georgia,serif;font-weight:500;letter-spacing:-0.015em}
.mega-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(2.6rem,6.5vw + .6rem,4.75rem);font-weight:400;letter-spacing:-0.02em;line-height:1.02}
.mega-title .accent{color:var(--accent);font-style:italic}
`;
