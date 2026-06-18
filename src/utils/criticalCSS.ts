/**
 * Extracts and returns critical CSS for above-the-fold content.
 * This is placed directly inline in index.html to eliminate render-blocking CSS.
 */
export const criticalCSS = `
/* Critical above-the-fold styles */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background-color:#fcfcf9;color:#364541;font-family:'Inter',system-ui,sans-serif;overflow-x:hidden;line-height:1.6;font-size:clamp(1rem,4vw,1.125rem);text-align:center;-webkit-font-smoothing:antialiased}
.app-shell{display:flex;flex-direction:column;min-height:100vh}
h1,h2,h3,h4{color:#121212;text-align:center;font-weight:500;letter-spacing:-0.02em}
.mega-title{font-family:'Space Grotesk','Inter',sans-serif;font-size:clamp(2.8rem,8vw + 1rem,5rem);font-weight:700;letter-spacing:-0.04em;line-height:0.92;color:#121212;text-transform:uppercase}
.mega-title .accent{color:#1a8b5c}
.section-badge{display:inline-flex;align-items:center;gap:8px;background:#121212;color:#fff;padding:6px 14px;border-radius:100px;font-family:'SF Mono',monospace;font-size:0.65rem;font-weight:500;letter-spacing:0.15em;text-transform:uppercase}
.section-badge::before{content:'';width:6px;height:6px;border-radius:50%;background:#1a8b5c;flex-shrink:0}
.btn-accent{display:inline-flex;align-items:center;gap:6px;padding:10px 22px;background:#1a8b5c;color:#fff;font-family:'Space Grotesk',sans-serif;font-size:0.78rem;font-weight:700;letter-spacing:0.02em;border-radius:100px;text-decoration:none;position:relative;overflow:hidden;transition:transform 400ms cubic-bezier(0.23,1,0.32,1),box-shadow 400ms cubic-bezier(0.23,1,0.32,1)}
.btn-outline{display:inline-flex;align-items:center;padding:10px 22px;background:transparent;color:#364541;font-family:'Space Grotesk',sans-serif;font-size:0.78rem;font-weight:700;border:1px solid rgba(18,18,18,0.1);border-radius:100px;text-decoration:none;letter-spacing:0.02em;transition:all 400ms cubic-bezier(0.23,1,0.32,1)}
.hero{position:relative;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:120px 32px 48px;background:transparent}
.hero-ambient{position:absolute;inset:0;background:radial-gradient(ellipse 600px 400px at 15% 30%,rgba(26,139,92,0.25),transparent),radial-gradient(ellipse 500px 500px at 85% 70%,rgba(26,139,92,0.25),transparent);opacity:0.5;pointer-events:none}
.hero-content{position:relative;z-index:2;width:100%;max-width:1400px;margin:0 auto;display:flex;flex-direction:column;align-items:center}
.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;width:100%;padding-top:24px}
.hero-copy{display:flex;flex-direction:column;gap:20px;text-align:left}
.hero-headline{text-align:left;line-height:0.92!important}
.hero-subhead{font-family:'Inter',sans-serif;font-size:clamp(0.95rem,2vw,1.15rem);color:#52635f;line-height:1.6;max-width:440px;text-align:left}
.hero-cta-row{display:flex;gap:12px;flex-wrap:wrap;padding-top:4px}
.hero-product{position:relative;display:flex;align-items:center;justify-content:center}
.hero-product-glow{position:absolute;width:70%;height:70%;border-radius:50%;background:var(--accent);opacity:0.15;filter:blur(80px);transform:scale(0.8);pointer-events:none}
.hero-product-img{position:relative;z-index:2;width:100%;max-width:380px;height:auto;object-fit:contain;filter:drop-shadow(0 40px 80px rgba(0,0,0,0.25)) drop-shadow(0 12px 30px rgba(0,0,0,0.15)) contrast(1.08) saturate(1.05);transition:transform 0.8s cubic-bezier(0.23,1,0.32,1),filter 0.8s cubic-bezier(0.23,1,0.32,1)}
@media(max-width:768px){.hero{padding:calc(80px + 40px) 32px 48px}.hero-grid{grid-template-columns:1fr;gap:32px;text-align:center}.hero-copy{align-items:center;text-align:center;order:2}.hero-headline{text-align:center!important}.hero-subhead{text-align:center}.hero-product{display:none!important}.hero-cta-row{flex-direction:column;width:100%}}
@media(min-width:769px)and(max-width:1024px){.hero-product-img{max-width:300px}}
*:focus-visible{outline:2px solid #1a8b5c;outline-offset:4px}
`;