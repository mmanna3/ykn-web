# ykn-web

Landing de **YKN Studio** (dominio previsto: www.ykn.ar). HTML + CSS + JS sin build: se sirve tal cual.

## Correr local

```bash
python3 -m http.server 8765
```

Abrir http://localhost:8765 (`?lang=en` fuerza inglés).

## Estructura

- `index.html` — contenido en castellano (fuente de verdad del texto ES).
- `main.js` — traducciones al inglés (`EN`), tabs, animaciones, easter egg (tipear Y-K-N) y envío del formulario.
- `styles.css` — estilos. Color principal: verde lima `#c6f432`.
- `img/` — capturas optimizadas (webp). Las originales quedan en `raw/` (ignorado por git).

## Formulario de contacto

Usa [FormSubmit](https://formsubmit.co) (sin backend) y llega a `ykn.software.com@gmail.com`.
**La primera vez** que alguien envía el formulario, FormSubmit manda un mail de activación a esa casilla: hay que confirmarlo una vez y desde ahí los mensajes llegan directo.

## Capturas

- Web EDEFI: tomadas de https://edefi.com.ar con Playwright (desktop 1440×900 y mobile 390×844, @2x).
- App EDEFI: simulador iOS (iPhone 16 Pro) con la app de `liga/app-carnet-digital` contra la API de producción, pantallas públicas.
- Panel admin: `liga/liga-fe` contra su mock server de E2E (datos de prueba).

## Dominio

Cuando se publique: agregar un archivo `CNAME` con `www.ykn.ar` y configurar el DNS (CNAME `www` → `mmanna3.github.io`).
