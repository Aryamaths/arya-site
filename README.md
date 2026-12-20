# Arya – website

AI tutor (Maths, Physics, Chemistry) by Deepak Sir. Website files:

- `index.html` – the page students see
- `api/chat.js` – the small server that talks to Claude (keeps the API key secret, adds web search)
- `privacy.html` – privacy page (draft)

## Settings on Vercel (Environment Variables)

| Name | Value | Needed? |
|---|---|---|
| `ANTHROPIC_API_KEY` | your key from console.anthropic.com | Yes |
| `ARYA_CODE` | an access code you give students, e.g. `vizag2026` | Recommended while testing |
| `ARYA_MODEL` | Claude model name (default `claude-sonnet-5-5`) | No |
| `ARYA_SEARCH` | write `off` to switch off web search | No |

## Steps (short)

1. **Anthropic Console** (console.anthropic.com): make an account, add credits, create an API key, set a monthly spend limit, and switch on web search.
2. **GitHub** (github.com): make a new repository called `arya` and upload these files (keep the `api` folder).
3. **Vercel** (vercel.com): sign in with GitHub → Add New → Project → import `arya` → add the Environment Variables above → Deploy.
4. Open the `…vercel.app` link on your phone and test.
5. Later: buy a domain and add it in Vercel → Project → Settings → Domains.

Every time you upload a changed file to GitHub, Vercel updates the website by itself.
