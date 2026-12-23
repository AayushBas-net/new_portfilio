# Aayush Basnet portfolio
1. npm install
2. npm run assets   (downloads your images from the live site; run BEFORE replacing it)
3. npm run dev

Edit content in src/data/. TODO: project years, your role and tools per project; case studies for Graphic designs and Kothabhada; CV link.

## Deploying to Cloudflare Workers

Use `npm run cf:build` as the Cloudflare build command and `npm run cf:deploy` as the deploy command. The build command runs both the Next.js build and the OpenNext Cloudflare adapter; deploying with `wrangler deploy` alone does not produce the required `.open-next` output.
