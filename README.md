# Precision Lackcenter

Nuxt 3 prototype for a Swedish-first billackering system.

## Run

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000/` unless Nuxt prints another port.

## Current Scope

- Swedish dark-mode workshop UI.
- Login screen at `/login`.
- Overview dashboard at `/`.
- Lackeringsintag at `/intag`.
- Mock registration lookup through `/api/vehicle/[registration]`.
- Selectable SVG car body with part-based pricing.
- Automatic material, moms 25%, and total calculation.
- Booking calendar at `/kalender`.
- Staff management at `/personal`.
- Editable price-list prototype at `/prislista`.

## Test Registration Numbers

- `ABC123`: Mercedes-Benz A 180 AMG Line.
- `DEF456`: Volvo V60 B4.
- `GHI789`: Tesla Model 3 Long Range.

## Environment Variables

Copy `.env.example` to `.env` and add keys there.

```bash
TRAFIKVERKET_API_KEY=your_trafikverket_or_trafiklab_key_here
TRAFIKVERKET_API_BASE_URL=https://api.trafikinfo.trafikverket.se/v2/data.json
```

The Trafikverket integration is server-side only. Do not expose the key in Vue pages or browser code.

## Next Technical Steps

- Replace mock vehicle lookup with Biluppgifter, Xevato, or Transportstyrelsen-backed data.
- Persist customers, vehicles, price lists, estimates, bookings, and staff in MongoDB.
- Add generated PDF offers and email/SMS notifications.
- Expand SVG templates by body type and common Swedish vehicle models.
