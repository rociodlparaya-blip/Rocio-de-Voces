# Estadísticas de Instagram automáticas

Guía para poner en marcha la sincronización diaria de las estadísticas de Instagram de Rocío. Los números se muestran en "¿Sos una marca?" (Inicio) y en /marcas.

Tiempo estimado: 30 a 45 minutos, una sola vez.

## Cómo funciona

1. Todos los días a las 10:00 UTC (7:00 en Argentina), Vercel llama a la ruta `/api/instagram` del sitio.
2. La ruta pide los números a Instagram, la misma fuente que usa Beacons para el media kit.
3. Guarda los números en Sanity, en el documento "Estadísticas de Instagram".
4. El sitio muestra esos números. Si una sincronización falla, quedan los últimos guardados.
5. El acceso a Instagram (token) dura 60 días. El sitio lo renueva solo una vez por semana, así que nadie tiene que volver a tocarlo.

Mientras la conexión no esté activa, o si Rocío la apaga en el panel, el sitio muestra las métricas cargadas a mano en Áreas → Marcas → Métricas.

## Quién hace qué

| Paso | Quién |
|---|---|
| 0. Publicar el código | Desarrollador |
| 1. Revisar que la cuenta de Instagram sea profesional | Rocío |
| 2. Crear la app en Meta | Desarrollador (o Rocío) |
| 3. Agregar a Rocío como tester | Desarrollador, y Rocío acepta |
| 4. Generar el token | Rocío inicia sesión; el desarrollador copia el token |
| 5. Cargar las variables en Vercel | Desarrollador |
| 6. Primera sincronización | Desarrollador |
| 7. Comprobar en el sitio y el panel | Los dos |

Conviene hacer los pasos 3 y 4 juntos, en una llamada, porque Rocío tiene que aceptar una invitación e iniciar sesión.

---

## Paso 0. Publicar el código

La automatización está en el código, pero todavía no se commiteó ni se desplegó. Antes de empezar:

1. Hacé commit de los cambios y subilos a la rama que despliega Vercel. Estos son los archivos nuevos:
   - `app/api/instagram/route.ts`
   - `app/content/instagram.ts`
   - `app/content/instagram-tag.ts`
   - `app/components/instagram-stats.tsx`
   - `sanity/lib/write.ts`
   - `sanity/schemaTypes/instagram.ts`
   - `vercel.json`
2. Esperá a que el despliegue de producción termine.
3. Comprobá que la ruta existe:

   ```sh
   curl https://<dominio>/api/instagram
   ```

   Tiene que responder `{"ok":false,"error":"No autorizado."}`. Esa respuesta es la correcta: la ruta está protegida y todavía no le pasamos la clave.

## Paso 1. Revisar que la cuenta de Instagram sea profesional

Instagram solo comparte estadísticas de cuentas profesionales. La de Rocío ya lo es, porque Beacons accede a sus estadísticas, pero conviene confirmarlo:

- En la app de Instagram, entrá a Perfil → menú ☰ → Configuración. Tiene que aparecer "Herramientas para creadores" o "Herramientas para empresas".
- Si dice "Cambiar a cuenta profesional", la cuenta es personal. Hay que cambiarla a "Creador" antes de seguir.

## Paso 2. Crear la app en Meta

La app es solo el "permiso técnico" para leer los números. No se publica ni la ve nadie.

1. Entrá a [developers.facebook.com](https://developers.facebook.com) con una cuenta de Facebook. Puede ser la tuya o la de Rocío. Si es la primera vez, Meta pide registrarse como desarrollador: aceptar los términos y verificar un teléfono.
2. Andá a **Mis apps → Crear app**.
3. Como caso de uso, elegí el de Instagram: **"Administrar mensajes y contenido en Instagram"**. Si te pide un tipo de app, elegí **"Negocio"**.
4. Ponele un nombre, por ejemplo `Rocío de Voces – sitio`, y un email de contacto. Creala.
5. Dentro de la app, abrí el caso de uso de Instagram y entrá a **"Configuración de la API con inicio de sesión de Instagram"** (en inglés: *API setup with Instagram business login*).
6. Revisá que estén activos estos dos permisos (*permissions*):
   - `instagram_business_basic`
   - `instagram_business_manage_insights`

   Si alguno no aparece agregado, tocá "Agregar" al lado.

> Meta cambia los nombres de los menús seguido. Si algo no coincide exactamente, buscá la sección de Instagram con "inicio de sesión de Instagram" o "Instagram login".

La app queda en **modo desarrollo**, y está bien así. No hace falta enviarla a revisión de Meta ni publicarla, porque la única cuenta que va a usar es la de Rocío, que tiene un rol en la app.

## Paso 3. Agregar a Rocío como tester

1. En la app, andá a **Roles de la app → Roles**.
2. Tocá **Agregar personas** y elegí **Tester de Instagram** (*Instagram Tester*).
3. Escribí el usuario: `rociodevoces`. Enviá la invitación.
4. **Rocío** acepta la invitación desde Instagram. La forma más fácil es desde la web, en instagram.com:
   - Configuración → **Apps y sitios web** → pestaña **Invitaciones de tester** → **Aceptar**.
   - Si no aparece, esperá unos minutos y recargá.

## Paso 4. Generar el token

1. Volvé a **"Configuración de la API con inicio de sesión de Instagram"** y abrí la sección **"Generar tokens de acceso"**.
2. Tocá **Agregar cuenta**. Se abre la ventana de inicio de sesión de Instagram: **Rocío inicia sesión** con su cuenta y acepta los permisos.
3. Vuelve a aparecer la cuenta `rociodevoces` en la lista. Tocá **Generar token**.
4. Copiá el token, que es un texto largo que suele empezar con `IG`. Guardalo en un lugar seguro hasta el paso 5.
   - **Es una contraseña:** no lo mandes por WhatsApp ni por email; pegalo directo en Vercel.
   - Este token dura 60 días. Después el sitio lo renueva solo.

## Paso 5. Cargar las variables en Vercel

Hacen falta dos variables nuevas en **Producción**. La tercera ya está cargada.

| Variable | Valor | Estado |
|---|---|---|
| `INSTAGRAM_ACCESS_TOKEN` | el token del paso 4 | nueva |
| `CRON_SECRET` | una clave larga al azar (ver abajo) | nueva |
| `SANITY_API_WRITE_TOKEN` | — | ya cargada en Producción ✓ |

Para generar el `CRON_SECRET`:

```sh
openssl rand -hex 32
```

Guardá esa clave: la vas a usar en el paso 6.

**Opción A: desde el sitio de Vercel.** Andá a Proyecto → **Settings → Environment Variables → Add**. Cargá cada variable marcando solo **Production**.

**Opción B: desde la terminal**, en la carpeta del proyecto. Cada comando pide pegar el valor:

```sh
vercel env add INSTAGRAM_ACCESS_TOKEN production
vercel env add CRON_SECRET production
```

Después, **volvé a desplegar producción**: los cambios en las variables recién se aplican en un despliegue nuevo.

- Desde el sitio: Deployments → el último → ⋯ → **Redeploy**.
- O desde la terminal: `vercel --prod`.

## Paso 6. Primera sincronización

La tarea diaria va a correr sola a la mañana siguiente, pero conviene probarla ya:

```sh
curl -H "Authorization: Bearer <CRON_SECRET>" https://<dominio>/api/instagram
```

Si salió bien, responde algo así:

```json
{ "ok": true, "username": "rociodevoces", "followers": 29600, "syncedAt": "…", "missing": [] }
```

- **`missing` vacío:** se leyeron todas las métricas.
- **`missing` con mensajes:** esas métricas Instagram no las entregó (por ejemplo, alguna que Meta todavía no habilitó para su cuenta). Se omiten y el resto se muestra igual; no es un error.
  - Puede aparecer un mensaje sobre "refresh". Significa que el token tiene menos de un día y Meta todavía no deja renovarlo. Se renueva solo en la próxima sincronización.

## Paso 7. Comprobar

1. **En el panel**, en `/studio` → **Estadísticas de Instagram**: tienen que aparecer la cuenta, los seguidores y la fecha de hoy en "Actualizadas".
2. **En el panel**, en Áreas → Marcas → pestaña **Métricas**: el interruptor **"Mostrar mis estadísticas de Instagram"** tiene que estar activado. Viene activado; si alguien lo apagó, prendelo y publicá.
3. **En el sitio**: en Inicio, en "¿Sos una marca?", y en /marcas tiene que verse el panel con "Instagram · @rociodevoces · actualizado el …". Si todavía muestra lo anterior, recargá la página una vez; la primera visita después de la sincronización trae los números nuevos.
4. **En Vercel**: Proyecto → **Settings → Cron Jobs** tiene que listar `/api/instagram` todos los días a las 10:00 UTC. Desde ahí también se puede correr a mano ("Run").

Listo. A partir de acá no hay que hacer nada más.

---

## Mantenimiento

- **Día a día:** nada. Los números se actualizan solos todos los días y el token se renueva solo.
- **Para ocultar los números:** apagar el interruptor del paso 7.2. Se vuelven a mostrar las métricas cargadas a mano, si hay.
- **Si Rocío cambia la contraseña de Instagram o quita el acceso de la app** (en Instagram → Apps y sitios web), la sincronización deja de funcionar y el sitio sigue mostrando los últimos números guardados. Para reconectar:
  1. Repetir el paso 4: generar un token nuevo.
  2. Reemplazar `INSTAGRAM_ACCESS_TOKEN` en Vercel. El token nuevo reemplaza automáticamente al guardado.
  3. Volver a desplegar y correr el paso 6.

## Si algo falla

| Respuesta o síntoma | Causa | Qué hacer |
|---|---|---|
| `"No autorizado."` (401) | Falta el `CRON_SECRET`, no coincide, o no se volvió a desplegar después de cargarlo. | Revisar la variable y la clave del `curl`. Volver a desplegar. |
| `"Falta INSTAGRAM_ACCESS_TOKEN."` | La variable no está en Producción, o falta el despliegue. | Paso 5. |
| `"Falta la variable de entorno SANITY_API_WRITE_TOKEN."` | Falta el token de escritura de Sanity en Producción. | Cargarlo en Vercel (es el mismo de `.env.local`). |
| `"Instagram me: Invalid OAuth access token…"` (502) | El token está mal copiado, venció o fue revocado. | Paso 4 de nuevo y reemplazar la variable. |
| `"…does not have permission…"` o `"(#10)…"` | Falta uno de los dos permisos en la app, o Rocío no los aceptó. | Paso 2.6. Después repetir el paso 4. |
| Faltan los datos de audiencia | Instagram solo da la audiencia desde los 100 seguidores; a veces tarda hasta 48 h. | Esperar a la próxima sincronización. |
| El sitio no cambia | La sincronización no corrió, o es la primera visita. | Ver Settings → Cron Jobs en Vercel; recargar la página. |

## Detalle técnico

- **Ruta:** `app/api/instagram/route.ts`. Solo responde con el `Authorization: Bearer <CRON_SECRET>` que Vercel envía al cron.
- **Lectura de Instagram:** `app/content/instagram.ts`, con la API de Instagram con inicio de sesión de Instagram (`graph.instagram.com`, v27.0). Cada métrica se pide por separado, así que una que falla no arrastra a las demás.
- **Métricas:** seguidores y publicaciones; en los últimos 30 días, cuentas alcanzadas, visualizaciones y cuentas que interactuaron; vistas promedio de los reels del período (o de los últimos 12); interacción (promedio de likes y comentarios por publicación sobre los seguidores); audiencia por país, ciudad, edad y género.
- **Token renovado:** se guarda en el documento privado de Sanity `secrets.instagram`. Los ids con punto nunca son públicos. Se renueva cada 7 días; si la variable de entorno cambia, gana la nueva.
- **Números:** se guardan en el documento `instagramStats`, que el panel muestra en solo lectura.
- **Caché:** el sitio los lee con su propia etiqueta de caché (`instagram`), que la ruta vence al guardar.
- **Plan de Vercel:** el plan Hobby permite una tarea programada por día, que es justo la que se usa.
