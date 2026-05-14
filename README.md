# Pet Personality Lab

Lokální MVP consumer webu mimo job/PV business: hravý personality test pro psy, kočky a další mazlíčky. Uživatel zadá základní info, oblíbenou aktivitu, zvláštnost a cíl péče. Aplikace vygeneruje osobnostní archetyp, shareable text/card, doporučení péče a přirozené monetizační sloty.

## Tech stack

- Vite
- React
- TypeScript
- CSS bez externích UI knihoven

## Lokální spuštění

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Vite vypíše lokální URL, typicky `http://localhost:5173/`.

## Build gate

```bash
npm run build
```

Náhled produkčního buildu:

```bash
npm run preview -- --host 0.0.0.0
```

## Co MVP obsahuje

- Polished landing page s jasným positioningem.
- Formulář pro psa/kočku/jiného mazlíčka.
- „Upload-ish“ placeholder pro budoucí fotku bez skutečného uploadu.
- Lokální generátor výsledku podle energie, social vibe a textových indicií.
- Sdílitelnou result card a copy-to-clipboard share text.
- Doporučení péče bez veterinárních slibů.
- Reklamní/affiliate placeholdery označené transparentně.
- FAQ, privacy/ad disclosure, SEO content sekci a ukázkové článkové titulky.
- Základní SEO meta tagy v `index.html`.

## Monetizační plán

1. **Affiliate doporučení podle archetypu**
   - Puzzle hračky/enrichment pro vysokou energii.
   - Pelechy, škrabadla, vyvýšená místa a cestovní doplňky.
   - Krmivo, pojištění a lokální pet služby jen s jasným označením.

2. **Native ads bez dark patterns**
   - Reklama bude explicitně označená jako reklama/sponzorováno.
   - Žádné falešné countdowny, zamaskovaná tlačítka ani klamavé kliky.
   - Uživatel musí poznat rozdíl mezi výsledkem testu a komerčním modulem.

3. **SEO content engine**
   - Evergreen články o pet enrichmentu, osobnostech mazlíčků a výběru produktů.
   - Interní prolinkování z výsledků na relevantní články.
   - Programatické landing pages pro bezpečné obecné archetypy, ne konkrétní celebrity.

4. **Dobrovolný email lead magnet**
   - Checklist péče podle archetypu.
   - Bez předvyplněných souhlasů, s jasným privacy textem.

## Další kroky

- Přidat perzistentní URL pro sdílení výsledků (`/result/:slug`).
- Vygenerovat PNG/SVG share card pro sociální sítě.
- Přidat anonymní analytics eventy po souhlasu.
- Napojit skutečný affiliate katalog přes konfigurovatelný JSON.
- Přidat testy pro `generateResult` po přesunu logiky do samostatného modulu.
