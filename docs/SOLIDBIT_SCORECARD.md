# SolidBit Landing — Methodology Scorecard

## Estado

**PILOT 02 — IMPLEMENTED / PENDING VALIDATION**

No se declara `CLOSED/PASS` hasta ejecutar los gates locales y de producción.

## Necesidad vigente

La landing debe:

1. presentar a **SolidBit** como empresa de soluciones de software de calidad;
2. transmitir su filosofía y forma de tomar decisiones;
3. presentar sus dos productos actuales:
   - **Ecommerce completo**;
   - **SolidPOS**, punto de venta offline-first con dashboard administrativo en la nube;
4. convertir visitas relevantes en conversaciones comerciales;
5. utilizar la propia Metodología SolidBit para controlar la transformación y el release.

## Evidencia estructural

| Indicador | Ecommerce recibido | Landing corporativa | Lectura |
|---|---:|---:|---|
| Dependencias runtime declaradas | 34 | 7 | Menor cadena de suministro activa |
| Route handlers HTTP | 52 | 3 | Menor superficie operativa y de seguridad |
| Rutas React Router | 26 | 0 | Una sola superficie pública no necesita router |
| Archivos de código activos | 67 | 7 | Incluye UI, servidor y automatización verificable |
| LOC activas aprox. | 7,700 | 1,305 | Más contenido comercial y gates sin recuperar la complejidad ecommerce |
| Integraciones activas de negocio | pagos, DB, auth, email, storage | contacto por email | Solo permanece la integración necesaria para conversión |
| Productos comunicados | ecommerce implícito como tienda | ecommerce + SolidPOS | La superficie ahora representa la empresa real |
| Deployment identity | no usada como gate | SHA de Railway en `/api/health` | Permite probar qué commit sirve producción |

Estas métricas describen superficie técnica; **no equivalen por sí mismas a calidad**.

## Atributos y evidencia requerida

| Atributo | Criterio | Evidencia |
|---|---|---|
| Adecuación al propósito | Empresa + productos + filosofía + CTA son comprensibles | revisión funcional/visual |
| Claridad comercial | Un visitante entiende qué vende SolidBit | evaluación humana + futura métrica de conversión |
| Mantenibilidad | Superficie pequeña y con responsabilidades claras | typecheck/build + revisión |
| Seguridad | No quedan pagos/auth/DB del ecommerce en landing | revisión de API, secretos y headers |
| Confiabilidad | Artefacto construido inicia y sirve contratos esperados | local smoke PASS |
| Release integrity | Producción sirve el mismo SHA que fue enviado | `RAILWAY_GIT_COMMIT_SHA` + production smoke |
| Trazabilidad | Necesidad → decisión → implementación → evidencia | docs Pilot 01/02 + Git |
| Velocidad metodológica | Menos ciclos de retrabajo hasta cierre | registrar iteraciones/hotfixes |
| Sostenibilidad operacional | Release rutinario, no artesanal | script + GitHub Actions |

## Delivery model

```text
CAMBIO COHERENTE
      ↓
LOCAL VALIDATE
      ↓
COMMIT
      ↓
PUSH MAIN
      ↓
RAILWAY AUTODEPLOY
      ↓
HEALTH = SHA ESPERADO
      ↓
PRODUCTION SMOKE
      ↓
PASS
```

GitHub Actions proporciona una segunda validación independiente del equipo local.

## Qué todavía NO podemos afirmar

Hasta ejecutar la nueva baseline no se puede afirmar que:

- `npm run validate` pase;
- el `package-lock.json` regenerado sea correcto;
- GitHub Actions pase;
- Railway acepte la nueva configuración;
- producción publique el SHA esperado;
- la landing esté visualmente aprobada en desktop/mobile;
- el formulario entregue correos reales;
- rendimiento/accesibilidad hayan mejorado en cifras medidas.

## Cierre del experimento

Cuando exista evidencia suficiente se compararán:

- ciclos de corrección;
- tiempo hasta PASS;
- defectos detectados localmente vs remotamente;
- retrabajo causado por requisitos incompletos;
- tamaño/superficie de la solución;
- calidad visual y funcional;
- confiabilidad del proceso de release.
