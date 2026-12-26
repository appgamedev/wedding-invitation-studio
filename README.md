# Wedding invitation studio

Make animated digital wedding invitations for clients, share a live link for each couple and collect RSVPs.

- `public/invite.js`: the invitation: designs, openings, languages, RSVP form
- `public/app.js`: the studio: clients, editor, guests, tables, delivery
- `public/host.js`: connects the studio to the API
- `api/index.js`: login, saving, photos, live invitations (`/i/<id>`) and RSVPs

## Settings

Set these in Vercel under Settings > Environment Variables, then redeploy. Without both, the studio runs as a demo and saves nothing.

| Name | Value |
| --- | --- |
| `DATABASE_URL` | A Postgres connection string. Tables are created on first use. |
| `STUDIO_PASSWORD` | Your studio password, at least 12 characters. Changing it signs everyone out. |

## Add a design

For a picture design, put a 1000 by 1950 JPEG in `public/art` and add an entry with `img` to `D` in `public/invite.js`. For a drawn design:

In `public/invite.js`, add a drawing to `art` (400 by 800 SVG) and its colors and fonts to `D`, and add the fonts to `fonts`. Then add sample names to `SAMPLE` in `public/app.js`.
