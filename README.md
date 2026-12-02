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

## Dominio y deploy

Hosting: **GitHub Pages** (branch `main`, raíz). DNS: **Cloudflare**. Dominio: **ykn.ar** (NIC Argentina).

### Estado (actualizado 2026-12-02)

- [x] Sitio publicado en GitHub Pages.
- [x] Archivo `CNAME` con `www.ykn.ar` en el repo. ⚠️ Desde entonces `mmanna3.github.io/ykn-web` redirige a `www.ykn.ar`, así que el sitio no se ve hasta que el DNS funcione.
- [x] Dominio solicitado en NIC como "especial", con la nota que justifica el nombre adjunta (vive en `nic/`, ignorado por git porque tiene datos personales).
- [x] Cuenta de Cloudflare creada y nameservers asignados.
- [ ] **NIC aprueba el dominio** ← acá estamos. Llega por mail.
- [ ] En NIC → Mis dominios → `ykn.ar` → **Delegar**: cargar los nameservers de Cloudflare:
  - `arely.ns.cloudflare.com`
  - `donald.ns.cloudflare.com`
- [ ] Esperar el mail de Cloudflare "ykn.ar is now active".
- [ ] Revisar en Cloudflare (DNS → Records) que estén estos registros, todos **DNS only** (nube gris):

  | Tipo | Name | Content |
  |---|---|---|
  | A | `@` | `185.199.108.153` |
  | A | `@` | `185.199.109.153` |
  | A | `@` | `185.199.110.153` |
  | A | `@` | `185.199.111.153` |
  | CNAME | `www` | `mmanna3.github.io` |

- [ ] Cloudflare → SSL/TLS → modo **Full (strict)**.
- [ ] GitHub → repo → Settings → Pages: que el chequeo de DNS de `www.ykn.ar` dé OK y activar **Enforce HTTPS**.
- [ ] (Recomendado) GitHub → Settings de la cuenta → Pages → **Verified domains**: verificar `ykn.ar` con el TXT que da GitHub (se carga en Cloudflare).
- [ ] Probar `https://ykn.ar` y `https://www.ykn.ar`, y mandar un mensaje de prueba por el formulario (confirmar el mail de activación de FormSubmit).

Si hace falta mostrar el sitio antes de que el dominio esté andando: borrar `CNAME` (vuelve a `mmanna3.github.io/ykn-web`) y agregarlo de nuevo al final.
