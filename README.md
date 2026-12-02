# Ban Bann portfolio + DeepSeek chat (Next.js)

- `app/page.js` – the site (markup in `app/body.html.js`, styles in `app/globals.css`, behaviour in `public/site.js`)
- `app/api/chat/route.js` – chat endpoint → DeepSeek. Edit `PROFILE` there to change what the AI knows.

## Run
```
npm install
cp .env.local.example .env.local   # add DEEPSEEK_API_KEY (optional; without it the chat uses built-in answers)
npm run dev
```
Deploy on Vercel and set `DEEPSEEK_API_KEY` in Environment Variables.
