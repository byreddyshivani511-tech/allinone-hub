# All-in-One Hub: Project Spec

## Goal
One free PWA where ordinary people find any app or website, compare prices, and ask questions in their own language. It saves phone storage and search time.

## Rules (never break these)
1. Everything must run at Rs 0: free hosting, free APIs, no subscriptions.
2. Never invent prices. Prices come only from our data. The AI only understands the question and writes the answer.
3. Every price shows "checked X minutes ago" and links to the official page.
4. If a price source fails, show the last known price with its date. Never show a crash or error screen.
5. The site must be fast, light and easy: 4 big buttons (Ask, Compare, My Apps, Help), no sign-up needed to start.
6. Languages: Telugu, Hindi, English, Kannada, Urdu (right-to-left), later Tamil, Malayalam, Marathi, Bengali.
7. Big text, voice-first option, simple screens for senior citizens.

## Price comparison format
For every product search (example: "cheapest earbuds"), show store by store in this order: Amazon, Flipkart, then others (Croma, Reliance Digital, etc.).

For each store:
- Store name and an "Open" link button
- Price range: starting from Rs X up to Rs Y
- Products sorted highest to lowest price (switch for lowest to highest)
- For each product: name, price, deal or offer if any, rating and review count, direct link, "price checked X minutes ago"
- Best pick in that store (best reviews for performance) with a one-line reason

After all stores, show:
- Cheapest option
- Best budget-friendly (best value): good rating at a low price, minimum rating required
- Overall best

Brand vs brand: if the user names brands, show a side-by-side table (price, battery, sound, rating, deals, links).

## Chatbot
- Shopping and price questions: answer only from our data.
- Everything else: answers freely like an AI assistant.
- Free models in order: Gemini, then Groq, then OpenRouter (automatic fallback so the user never sees an error).
- For health, money and legal topics, add "please confirm with an expert".
- Microphone: speech to text, answer read aloud. Browser speech first, Whisper on Groq as backup.

## Build order
1. Language picker, 4 big buttons, links hub
2. PWA install
3. Deploy free on Cloudflare or Vercel
4. Chatbot and mic
5. Price comparison
6. New features one by one: photo and barcode search, share-to-compare, fake discount detector, best offer finder, sale calendar, recharge comparison, total cost view, scam checker, subscription tracker, complaint writer, government schemes finder, and more

## Honest limits
- Amazon and Flipkart live prices need affiliate approval. Until then show the store search link plus data we can legally get.
- Subscription prices are a manually updated dated table.
- Other apps cannot run inside our site. We link to them.