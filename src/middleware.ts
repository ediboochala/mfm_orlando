import { NextResponse, type NextRequest } from 'next/server'

// ─── MAINTENANCE MODE ────────────────────────────────────────────────
// While true, every page on the site shows the maintenance notice.
// To reopen the website, set this to false and redeploy.
const MAINTENANCE_MODE = false
// ─────────────────────────────────────────────────────────────────────

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Maintenance in Progress | MFM Tampa</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{
    display:flex;align-items:center;justify-content:center;
    min-height:100vh;padding:24px;
    font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
    background:#FAF7F2;color:#1C1C1C;text-align:center;
  }
  .card{
    max-width:520px;width:100%;background:#fff;border-radius:20px;
    padding:48px 32px;box-shadow:0 10px 40px rgba(128,0,128,.12);
    border-top:6px solid #800080;
  }
  img{width:96px;height:auto;margin-bottom:24px}
  h1{
    font-family:Georgia,"Times New Roman",serif;
    font-size:clamp(1.6rem,5vw,2.1rem);color:#800080;margin-bottom:12px;line-height:1.25;
  }
  p{font-size:1.05rem;color:#4A2E52;line-height:1.6}
  .bar{width:64px;height:3px;background:#C99700;border-radius:2px;margin:20px auto}
  .small{font-size:.9rem;color:#6B5E75}
</style>
</head>
<body>
  <main class="card">
    <img src="/mfm-logo.png" alt="MFM logo" />
    <h1>Please be patient</h1>
    <p>Maintenance in progress.</p>
    <div class="bar"></div>
    <p class="small">Our website is being updated and will be back shortly. Thank you for your patience.</p>
  </main>
</body>
</html>`

export function middleware(_req: NextRequest) {
  if (!MAINTENANCE_MODE) return NextResponse.next()
  return new NextResponse(html, {
    status: 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'retry-after': '3600',
    },
  })
}

// Run on every route except Next.js internals and static files (so the logo loads).
export const config = {
  matcher: ['/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)'],
}
