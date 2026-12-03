# Giel De Laet (demosite)

Demowebsite voor Giel De Laet, gemaakt door Billie Branding.
De volledige site (Home, Diensten, Over mij, Contact) draait als één Cloudflare Worker.

Live: https://gieldelaet.nick-c6f.workers.dev

Elke push naar `main` wordt automatisch gepubliceerd via Cloudflare Workers Builds.

## Structuur

- `src/worker.js`: de Worker met alle pagina's, CSS en scripts
- `wrangler.jsonc`: Cloudflare-configuratie

## Lokaal draaien en deployen

```bash
npx wrangler dev      # lokaal op http://localhost:8787
npx wrangler deploy   # handmatig naar Cloudflare (normaal niet nodig)
```

## Let op

Teksten, gegevens en foto's zijn nog plaatshouders. Het contactformulier verstuurt of bewaart niets, en de pagina's staan op `noindex`.
