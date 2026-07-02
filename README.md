# dayz-status-bot

Bot de Discord que muestra los jugadores online de tu servidor DayZ en su **estado** (actividad), sin tocar canales de voz.

Ejemplo de cómo se ve: `👁 Viendo 15/60 online | LaHoguera`

## 1. Crear el bot en Discord

1. Andá a https://discord.com/developers/applications → **New Application**.
2. En **Bot**, creá el bot y copiá el **Token** (lo vas a necesitar en el paso 3).
3. No hace falta activar ningún Privileged Intent (no leemos mensajes ni miembros).
4. En **OAuth2 → URL Generator**, marcá el scope `bot`, y con eso invitalo a tu servidor (no necesita permisos especiales para solo cambiar su estado).

## 2. Instalar dependencias

```bash
cd dayz-status-bot
npm install
```

## 3. Configurar variables de entorno

Copiá `.env.example` a `.env` y completá:

```bash
cp .env.example .env
```

```
DISCORD_TOKEN=tu_token_del_bot
SERVER_IP=188.255.171.147
QUERY_PORT=27016
SERVER_NAME=LaHoguera
UPDATE_INTERVAL_MINUTES=10
```

## 4. Correrlo localmente

```bash
npm start
```

## 5. Deploy en Railway (igual que tu otro bot)

1. Subí esta carpeta a un repo de GitHub (ej: `dayz-status-bot`).
2. En Railway: **New Project → Deploy from GitHub repo**.
3. En **Variables**, cargá las mismas variables del `.env` (`DISCORD_TOKEN`, `SERVER_IP`, `QUERY_PORT`, `SERVER_NAME`, `UPDATE_INTERVAL_MINUTES`).
4. Railway detecta el `package.json` y corre `npm start` solo.

## Notas

- `QUERY_PORT` es el puerto de **Steam Query** (27016 en tu caso), no el puerto de juego (2382).
- Si el server está caído, el bot cambia su estado a "Servidor offline ❌" con status `dnd` (punto rojo), así se nota de un vistazo.
- Podés cambiar `ActivityType.Watching` por `Playing` o `Listening` en `index.js` si preferís "Jugando a..." en vez de "Viendo...".
- Este bot es independiente de tu `dayz-bot` que renombra el canal de voz — podés correr ambos al mismo tiempo sin conflicto, son procesos separados.
