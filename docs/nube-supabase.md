# Cuentas y progreso en la nube (Supabase)

El juego guarda el progreso en el dispositivo (`localStorage`). Con una cuenta, ese progreso también se guarda en Supabase y se puede usar en otros dispositivos. Es opcional: **sin configurar nada, el juego funciona igual y el botón CUENTA no aparece**.

## Qué se sincroniza y cómo se fusiona

- Se sube: el progreso (`pgs2`: estrellas por nivel de cada libro), las notas del Juicio (`pgx`, `pgx_<libro>`, `pgx_todos`), la mejor defensa (`pgd`) y lo ya leído del Libro del Peregrino (`pgl`).
- No se sube: los ajustes (`pga`) ni el último libro abierto (`pgn`), que son de cada dispositivo.
- Regla de fusión (`fusionar` en `juego/game/nube.js`): **nunca se pierde progreso**. De cada nivel se queda la mayor cantidad de estrellas entre el dispositivo y la nube; de las notas, la mayor; lo leído, la unión. Salir de la cuenta no borra nada del dispositivo.
- Si en un dispositivo con progreso de otra cuenta se entra con una cuenta distinta, se pregunta si usar solo el progreso de la cuenta nueva o unir ambos.
- Cuándo se sincroniza: al entrar, al pulsar SINCRONIZAR AHORA y 4 segundos después de guardar un nivel o un Juicio (si hay sesión). Sin conexión no pasa nada: el progreso queda en el dispositivo y se sube la próxima vez.

## Configuración (una sola vez)

1. Crea un proyecto en <https://supabase.com> (plan gratuito).
2. En **SQL Editor** ejecuta:

```sql
create table public.progreso (
  user_id uuid primary key references auth.users(id) on delete cascade,
  datos jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);

alter table public.progreso enable row level security;

create policy "ver el propio progreso" on public.progreso
  for select to authenticated using (auth.uid() = user_id);
create policy "crear el propio progreso" on public.progreso
  for insert to authenticated with check (auth.uid() = user_id);
create policy "actualizar el propio progreso" on public.progreso
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "borrar el propio progreso" on public.progreso
  for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.progreso to authenticated;
```

2b. Para que cada jugador pueda borrar su propia cuenta desde el juego (botón «BORRAR MI CUENTA»), ejecuta también en el SQL Editor. La función solo borra al usuario que la llama (`auth.uid()`) y su progreso se elimina en cascada:

```sql
create or replace function public.borrar_mi_cuenta()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.borrar_mi_cuenta() from public, anon;
grant execute on function public.borrar_mi_cuenta() to authenticated;
```

3. En **Authentication > URL Configuration**: *Site URL* = `https://jheremy-conca.github.io/PEREGRINO/`. En **Authentication > Providers > Email** se puede dejar la confirmación por correo activada (el juego avisa «revisa tu correo») o desactivarla para probar.
4. En **Project Settings > API** copia la *Project URL* y la clave *anon public* (es pública por diseño; la protección la dan las políticas de arriba. **Nunca uses la clave `service_role` en el juego**).
5. En GitHub: **Settings > Secrets and variables > Actions > Variables** crea `SUPABASE_URL` y `SUPABASE_ANON_KEY` con esos dos valores. El flujo `publicar.yml` los pasa al compilar como `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (leídos en `juego/game/nube_config.js`).
6. Vuelve a publicar (push a `main` o *Run workflow*). Aparece el botón CUENTA en el inicio.

Para probar en local: `VITE_SUPABASE_URL=... VITE_SUPABASE_ANON_KEY=... npx nuxt generate` (o `nuxt dev`).

## Correo de confirmación (SMTP propio)
El correo integrado de Supabase permite muy pocos envíos por hora y devuelve «Demasiados intentos». Está configurado un SMTP propio (Brevo, plan gratuito):
- **Supabase > Authentication > Emails > SMTP Settings**: host `smtp-relay.brevo.com`, puerto `587`, usuario y clave SMTP de Brevo (la clave solo se guarda en Supabase, nunca en el repositorio), remitente verificado en Brevo.
- **Authentication > Rate Limits**: se puede subir el límite de correos por hora (ahora 30).
- No activar en Brevo el bloqueo de IP no autorizadas: las IP de Supabase cambian.
- Plantilla **Confirm sign up** en español, con la imagen `https://jheremy-conca.github.io/PEREGRINO/img/portada.png` y el enlace `{{ .ConfirmationURL }}`.
- Al abrir el enlace, el juego entra solo a la cuenta y limpia la dirección (`leerEnlace()` en `nube.js`).
- **Recuperar contraseña**: el botón «¿OLVIDASTE TU CONTRASEÑA?» (panel CUENTA) pide el correo y Supabase manda la plantilla **Reset password**. El enlace vuelve al juego con `type=recovery`, se entra a la cuenta y se abre el panel para escribir la contraseña nueva (`recuperar()` y `cambiarClave()` en `nube.js`). Conviene poner esa plantilla en español, igual que la de confirmación.
- Las claves caducan tras 90 días sin uso en Brevo: si dejan de salir correos, generar otra clave SMTP.

## Cómo funciona (para quien mantenga el código)

- `juego/game/nube.js`: llamadas REST sin dependencias (`/auth/v1/signup`, `/auth/v1/token`, `/rest/v1/progreso`), sesión en `localStorage` (`pgu`), renovación del token y la fusión (`recogerLocal`, `fusionar`, `sincronizar`).
- `juego/game/nube_ui.js`: el panel de cuenta, en HTML sobre el juego (el teclado del móvil funciona mejor que con campos de Phaser).
- `ui.js` expone `alGuardar(fn)`; `guardarProg()` lo llama, y así `nube.js` sabe cuándo subir.
- Una fila por usuario en `public.progreso` (`datos` es un JSON con `prog`, `leido`, `x` y `pgd`). Cada usuario solo ve y cambia la suya.
