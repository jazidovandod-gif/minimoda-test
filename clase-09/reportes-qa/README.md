# Reporte de métricas de QA · Clase 9

Reporte de la corrida de **Checkout MiniModa** (16 casos, camino crítico CC-01 a CC-06, 2 corridas). Se usa la **corrida 2** como corrida actual.

- Ver interactivo: _(PENDIENTE: el vínculo de lector de Data Studio lo genera Jazid)_
- Ver PDF: _(PENDIENTE: `mi-reporte.pdf` exportado desde Data Studio)_
- Borrador de respaldo: [borrador-reporte-no-datastudio.pdf](borrador-reporte-no-datastudio.pdf). Está armado con los mismos CSV, pero **no** es la exportación de Data Studio.
- Datos: [resultados-largo.csv](resultados-largo.csv) · [defectos.csv](defectos.csv) · hoja con fórmulas [Checkout-MiniModa-Clase9.xlsx](Checkout-MiniModa-Clase9.xlsx)

## Parte 0 · Preguntas de negocio

- **Decisión:** ¿damos el ok a la corrida 2 del checkout o frenamos para atacar los defectos del camino crítico?
- **Quién la toma:** el equipo de pruebas y, si hubiera un go/no-go, el PO.
- **Preguntas:**
  1. ¿Pasó la corrida actual? → tasa de pase.
  2. ¿El camino crítico está cubierto **y** aprobado? → cobertura y, al lado, aprobación del camino.
  3. ¿Quedan defectos abiertos? ¿De qué severidad? → defectos abiertos por severidad.
  4. ¿Algo cambió entre las dos corridas? → inestabilidad.

## KPI (corrida 2; verificados con un script sobre los CSV)

| Nombre | Fórmula | Valor | Meta de ejemplo [PROPUESTA] | Decisión que informa |
|--------|---------|-------|-----------------------------|----------------------|
| Tasa de pase | pasados / ejecutados (corrida 2) | 13/16 = **81,25 %** | ≥ 90 % | Si la corrida, en general, alcanza para avanzar |
| Cobertura del camino crítico | ejecutados del camino / planificados del camino | 6/6 = **100 %** | 100 % | Si se probó todo lo crítico |
| Aprobación del camino (va al lado) | pasados del camino / ejecutados del camino | 4/6 = **66,67 %** | 100 % | Si lo crítico funciona (CC-02 y CC-05 fallan) |
| Defectos abiertos por severidad | defectos con estado = abierto (sin contar cerrados) | **5** (2 alta, 2 media, 1 baja) | 0 altas | Qué corregir primero. DEF-06 está cerrado y no entra |
| Inestabilidad | casos que cambiaron entre la corrida 1 y la 2 / casos ejecutados en las dos | 2/16 = **12,5 %** | ≤ 5 % | Si los resultados son confiables (OT-10 y OT-16) |

## Conclusión y acción [PROPUESTA: Jazid la revisa y la reescribe con sus palabras]

Conclusión y acción: el camino crítico del checkout está cubierto (100 %, 6/6), pero no está aprobado: en la corrida 2 pasaron solo 4 de los 6 casos del camino (66,67 %). CC-02 y CC-05 fallan en las dos corridas. Hay 5 defectos abiertos, 2 de ellos de severidad alta. DEF-06 está cerrado y no entra en ese recuento. Con una tasa de pase del 81,25 % (13/16) no alcanza para dar el ok. La inestabilidad es del 12,5 % (2/16): OT-10 pasó en la corrida 1 y falló en la 2, y OT-16 hizo lo contrario. Lo próximo no es sumar casos periféricos: hay que cerrar las altas abiertas, volver a correr el camino completo (sobre todo CC-02 y CC-05) e investigar qué cambió en OT-10.
