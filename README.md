# Aerven Klimaattechniek (demosite)

Demowebsite voor een fictief HVAC-bedrijf, gemaakt door Billie Branding.
De volledige site (Home, Diensten, Over ons, Contact) draait als één Cloudflare Worker.

Live: https://aerven-hvac-demo.nick-c6f.workers.dev

## Structuur

- `src/worker.js`: de Worker met alle pagina's, CSS en scripts
- `wrangler.jsonc`: Cloudflare-configuratie

## Lokaal draaien en deployen

```bash
npx wrangler dev      # lokaal op http://localhost:8787
npx wrangler deploy   # naar Cloudflare
```

## Let op

Alle inhoud is fictief. Het contactformulier verstuurt of bewaart niets, en de pagina's staan op `noindex`.
