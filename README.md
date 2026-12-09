# SolidBit — Landing corporativa

Sitio corporativo de **SolidBit**, construido como primer caso de aplicación de la Metodología SolidBit sobre un proyecto ya existente.

## Objetivo del producto

La landing debe comunicar con claridad:

1. qué es SolidBit y qué filosofía de ingeniería sigue;
2. qué problemas resuelve la empresa mediante software de calidad;
3. los dos productos disponibles actualmente:
   - **Ecommerce completo**;
   - **SolidPOS**, punto de venta offline-first con dashboard administrativo en la nube;
4. cómo trabaja SolidBit y por qué su proceso reduce riesgo y retrabajo;
5. un canal claro para iniciar una conversación comercial.

La metodología es un **diferenciador y mecanismo de confianza**, no el único producto que se está vendiendo.

## Arquitectura actual

La necesidad corporativa no requiere conservar el ecommerce original dentro de la landing. La nueva baseline mantiene únicamente:

- React + Vite para la experiencia pública;
- servidor HTTP pequeño para servir la SPA;
- `GET /api/health` con identidad del deployment;
- `POST /api/contact` con validación y rate limiting;
- proveedor de correo configurable server-side;
- automatización de validación, GitHub y verificación de Railway.

## Desarrollo

```powershell
npm install
npm run dev
```

## Gate local

```powershell
npm run validate
```

Ejecuta:

```text
typecheck
→ build de producción
→ smoke local sobre el artefacto construido
```

## Release automatizado

El repositorio de producción es `risejoaquin/solidbit`, rama `main`, conectado a Railway.

Una vez que el cambio coherente esté listo:

```powershell
.\scripts\release.ps1 -Message "Describe aquí el cambio"
```

El script ejecuta:

```text
working tree
→ gate local
→ diff checks
→ stage
→ commit
→ push main
→ Railway autodeploy
→ espera del commit exacto
→ production smoke
→ PASS / FAIL
```

El script **no declara PASS solo porque `git push` funcionó**. El endpoint `/api/health` expone `RAILWAY_GIT_COMMIT_SHA` y la verificación espera hasta que producción sirva exactamente el SHA recién enviado.

Para omitir intencionalmente la comprobación remota:

```powershell
.\scripts\release.ps1 -Message "..." -SkipProductionVerification
```

Debe utilizarse únicamente cuando exista una razón explícita.

## GitHub Actions

- `.github/workflows/ci.yml`: valida pull requests y ramas no productivas.
- `.github/workflows/production-verify.yml`: en cada push a `main` vuelve a ejecutar el gate y espera que Railway publique exactamente `${{ github.sha }}` antes de ejecutar smoke de producción.

Esto da dos controles independientes:

```text
LOCAL RELEASE GATE
+
REMOTE GITHUB GATE
```

## Railway

`railway.json` define:

- build;
- start;
- healthcheck `/api/health`;
- política básica de reinicio.

El deploy sigue siendo activado automáticamente por el repositorio GitHub conectado.

Producción actual:

`https://solidbit-production-c78f72d2.up.railway.app`

El dominio propio puede sustituir esta URL posteriormente sin cambiar la arquitectura del producto.

## Variables server-side

Consulta `.env.example`.

Las credenciales del canal de contacto no deben exponerse como variables `VITE_*` ni enviarse al navegador.

## Alcance del gate actual

Con la integración actual de Railway, un push a `main` inicia el deployment inmediatamente. Por eso el flujo tiene dos defensas:

1. **pre-push:** `release.ps1` no hace commit/push hasta que el gate local pase;
2. **post-push independiente:** GitHub Actions y el smoke de producción comprueban el deployment exacto.

Para un flujo organizacional más estricto, la evolución recomendada es proteger `main` y exigir CI antes del merge, o desactivar el autodeploy directo y permitir que CI dispare Railway únicamente después de aprobar todos los gates. Esa complejidad adicional se incorpora cuando el riesgo/equipo la justifique.

## Aplicar esta baseline sobre el ecommerce actual

La forma más segura es utilizar un **clone limpio** del repositorio y conservar el ZIP extraído fuera de él.

Desde la carpeta extraída de este entregable:

```powershell
.\scripts\apply-to-repo.ps1 -TargetRepo "C:\ruta\a\tu\clone\solidbit"
```

El script:

- exige un clone limpio en `main`;
- verifica que `origin` sea `risejoaquin/solidbit`;
- elimina mediante Git la baseline ecommerce rastreada;
- copia la nueva baseline completa, incluidos dotfiles y workflows;
- deja los cambios **sin commit** para que puedas revisarlos y elegir tu propio mensaje.

Después:

```powershell
cd C:\ruta\a\tu\clone\solidbit
npm install
.\scripts\bootstrap.ps1
.\scripts\release.ps1 -Message "Tu descripción del cambio"
```
