# SolidBit Pilot 02 — Corporate Product Landing + Verified Delivery

## Corrección de necesidad

La primera iteración interpretó la landing principalmente como presentación de filosofía/metodología. La necesidad real es más amplia:

> Presentar a SolidBit como empresa de soluciones de software de calidad, explicar su filosofía y mostrar sus dos productos actuales: ecommerce completo y SolidPOS offline-first con administración en la nube.

## Consecuencia metodológica

La información nueva invalida parcialmente la jerarquía de contenido anterior. Según SolidBit, una implementación no se conserva únicamente porque ya fue realizada: se actualiza el diseño para satisfacer la necesidad corregida.

## Prioridad de comunicación

```text
EMPRESA
↓
VALOR
↓
PRODUCTOS
↓
FILOSOFÍA / METODOLOGÍA
↓
CAPACIDADES
↓
CONTACTO
```

## Productos

### Ecommerce completo

Capacidad de comercio digital full-stack adaptable a distintos negocios.

### SolidPOS

Punto de venta offline-first con continuidad local y dashboard administrativo en la nube.

## Delivery gate

El nuevo objetivo operacional es que un release no termine en `git push`.

```text
VALIDATE LOCAL
↓
COMMIT
↓
PUSH MAIN
↓
RAILWAY AUTODEPLOY
↓
HEALTH REPORTA SHA ESPERADO
↓
PRODUCTION SMOKE
↓
PASS
```

## Evidencia de deployment

Railway proporciona `RAILWAY_GIT_COMMIT_SHA` para deployments originados por un trigger de GitHub. `/api/health` expone ese valor para que la validación pueda demostrar que la URL de producción está sirviendo exactamente el commit esperado.

## Definition of Done del piloto

- [ ] dependencias instaladas de forma reproducible;
- [ ] `npm run validate` PASS;
- [ ] landing presenta empresa + filosofía + dos productos;
- [ ] release script probado dentro de un clone Git real;
- [ ] GitHub Actions PASS;
- [ ] Railway despliega el SHA esperado;
- [ ] production smoke PASS;
- [ ] revisión visual desktop/mobile;
- [ ] canal de contacto configurado o documentado como blocker comercial.

Hasta que la evidencia exista, el estado correcto es `IMPLEMENTED / PENDING VALIDATION`, no `CLOSED/PASS`.
