> **Requirement correction:** este documento conserva la primera interpretación del piloto. La necesidad fue ampliada posteriormente para presentar explícitamente a SolidBit como empresa y sus dos productos actuales. La corrección y el nuevo delivery gate están documentados en `SOLIDBIT_PILOT_02.md`.

# SolidBit Pilot 01 — Ecommerce → Landing corporativa

## 1. Necesidad

El sistema deja de tener como propósito principal vender productos mediante un ecommerce y pasa a presentar la empresa SolidBit, su filosofía, su metodología y sus capacidades, con un canal claro para iniciar una conversación comercial.

## 2. Atributos prioritarios

1. **Claridad:** la propuesta de valor debe entenderse sin conocer previamente SolidBit.
2. **Mantenibilidad:** la superficie técnica debe corresponder al nuevo alcance.
3. **Rendimiento:** evitar dependencias y operaciones que no aportan a una landing.
4. **Seguridad:** reducir endpoints, secretos e integraciones innecesarias; el contacto permanece server-side.
5. **Accesibilidad y responsive:** navegación, contenido y formularios utilizables en escritorio y móvil.
6. **Trazabilidad:** el cambio debe poder justificarse desde necesidad → decisión → implementación → evidencia.

## 3. Baseline recibida

- Ecommerce full-stack.
- 52 endpoints HTTP aproximados.
- 22 rutas frontend aproximadas.
- 39 dependencias runtime declaradas.
- Catálogo, checkout, Stripe, auth, PostgreSQL/Supabase, admin, wishlist, cupones, reviews, recuperación de carrito y utilidades de migración/hotfix.
- Más de 5,000 líneas solamente entre `src/components`, `src/pages`, `src/hooks`, `src/api` y `src/lib`, sin contar `App.tsx` ni `server.ts`.

## 4. Decisión

No conservar capacidades del ecommerce únicamente porque ya existen. El propósito cambió y esas capacidades pasan a ser complejidad accidental.

Se establece una nueva baseline enfocada en:

- una landing SPA;
- contenido de marca y metodología;
- navegación por secciones;
- formulario de contacto;
- endpoint de health;
- servidor mínimo de producción.

El ZIP original conserva la implementación histórica; por ello no se mantiene código muerto dentro de la nueva baseline.

## 5. Cadena de razonamiento

```text
NECESIDAD
Presentar SolidBit y generar conversaciones
    ↓
ATRIBUTOS
Claridad + mantenibilidad + rendimiento + seguridad
    ↓
RESTRICCIÓN
Partimos de un ecommerce existente
    ↓
RIESGO
Conservar funcionalidades innecesarias aumenta superficie de fallo y mantenimiento
    ↓
DECISIÓN
Reducir el sistema a la mínima arquitectura que satisface la landing
    ↓
IMPLEMENTACIÓN
SPA + contacto server-side + health
    ↓
EVIDENCIA
lint + build + smoke de UI/API + comparación de superficie
```

## 6. Entry Gate

- [x] Propósito nuevo identificado.
- [x] Alcance de landing definido.
- [x] Capacidades ecommerce clasificadas como fuera de alcance.
- [x] Atributos prioritarios definidos.

## 7. Exit Gate

- [ ] `npm run lint` PASS.
- [ ] `npm run build` PASS.
- [ ] `npm run smoke` PASS.
- [ ] Landing carga en `/`.
- [ ] Navegación responsive funcional.
- [ ] `GET /api/health` = 200.
- [ ] Contacto rechaza payload inválido.
- [ ] Contacto no expone credenciales al frontend.
- [ ] Formulario funciona con proveedor de email configurado.
- [ ] No quedan rutas/endpoints ecommerce en la baseline.

## 8. Métricas para evaluar la metodología

### Velocidad

- tiempo desde definición de necesidad hasta una baseline ejecutable;
- número de ciclos de corrección necesarios hasta PASS.

### Complejidad

- dependencias runtime antes/después;
- endpoints antes/después;
- rutas frontend antes/después;
- líneas de código activas antes/después.

### Calidad

- lint/build;
- errores funcionales observados;
- accesibilidad básica y responsive;
- superficie de seguridad eliminada;
- claridad de propósito entre código y producto.

### Retrabajo

- cambios fuera de alcance;
- correcciones posteriores causadas por decisiones no justificadas;
- deuda técnica nueva registrada.

## 9. Deuda / pendientes conscientes

- Configurar dominio real de correo y direcciones corporativas antes de producción.
- Ejecutar smoke visual en navegadores reales después de instalar dependencias y levantar el proyecto.
- Añadir analítica únicamente cuando exista una pregunta de negocio concreta que la justifique.
- Añadir contenido legal final cuando se definan los datos realmente recolectados en producción.

## 10. Regla del piloto

No declarar `CLOSED/PASS` hasta obtener evidencia real de los gates. El cambio puede estar implementado y seguir `IN VALIDATION`.

## 11. Resultado estructural de la primera transformación

Comparación calculada contra el ZIP recibido:

| Métrica | Antes | Nueva baseline | Cambio |
|---|---:|---:|---:|
| Dependencias runtime | 34 | 7 | -79.4% |
| Dependencias de desarrollo | 11 | 7 | -36.4% |
| Declaraciones de rutas frontend | 26 | 0 (SPA de una sola superficie) | Router eliminado |
| Endpoints HTTP | 52 | 3 | -94.2% |
| Archivos fuente activos | 67 | 5 | -92.5% |
| LOC activas aproximadas (src + server + smoke) | 7,700 | 899 | -88.3% |

Estas reducciones **no son por sí mismas una prueba de calidad**. Son evidencia de que la nueva arquitectura está más alineada con el alcance actual. La validación funcional y visual sigue siendo obligatoria.

## 12. Estado de validación en el entorno de transformación

- La inspección estática no encontró restos funcionales de Stripe, Supabase, checkout, wishlist, cupones, auth o PostgreSQL en la nueva superficie activa.
- No se detectaron secretos reales en el código transformado.
- Se intentó instalar dependencias para ejecutar `lint` y `build`, pero el entorno de trabajo no pudo completar acceso al registro npm y la instalación agotó el tiempo disponible.
- Por metodología SolidBit, esto **no se convierte en PASS**: el piloto queda `IMPLEMENTED / IN VALIDATION` hasta ejecutar los gates en un entorno con acceso a dependencias.
