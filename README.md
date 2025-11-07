# Online Loto Generator - Checkpoint 1

**Sadržaj:** Express.js REST API (mock in-memory DB) koji implementira >10 endpointova raspoređenih kroz 2 routera.

## Pokretanje lokalno
1. `npm install`
2. `npm start`
3. Server će slušati na `http://localhost:3000`

## Struktura projekta
- server.js
- data.js
- routers/lottoRouter.js
- routers/userRouter.js
- package.json
- postman_collection.json

## Endpoints (sažetak)
- GET  /api/users
- GET  /api/users/:id
- POST /api/users
- GET  /api/users/:id/tickets
- GET  /api/lotto/tickets
- GET  /api/lotto/tickets/:id
- POST /api/lotto/tickets
- PUT  /api/lotto/tickets/:id
- PATCH /api/lotto/tickets/:id
- DELETE /api/lotto/tickets/:id
- GET  /api/lotto/draws
- POST /api/lotto/draws
- GET  /api/lotto/check/:ticketId/:drawId

## Git & GitHub (kratki vodič)
1. `git init`
2. `git add .`
3. `git commit -m "Checkpoint1 - initial commit"`
4. Create repo on GitHub, then:
   `git remote add origin https://github.com/<yourname>/online-loto-generator.git`
   `git branch -M main`
   `git push -u origin main`

