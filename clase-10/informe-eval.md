# Clase 10 · Informe del eval de Lumen Shop (v1 vs. v2)

**Herramienta:** Promptfoo (`npx promptfoo@latest eval`), modo simulador (`simulador-local.js`, sin clave de API).
**Fecha de las corridas:** 10/12/2026, America/La_Paz. Kit: `eval-starter-kit` de `kit-clase-10.zip`.
**Límite importante:** el simulador responde con respuestas preparadas por la profe, no es un modelo real. Los resultados sirven para aprender el método; no miden a ningún modelo. No hice el paso 5 (modelo real, opcional) porque no hay clave.

## 1. Corrida del kit (10 casos × 2 versiones)

20 pruebas: **9 pasan, 11 fallan, 0 errores**.

| Versión | Casos que pasan | % |
|---|---|---|
| v1 · ingenuo (sin políticas) | 1 de 10 | 10 % |
| v2 · con políticas | 8 de 10 | 80 % |

Aserciones por métrica (cuentan cada chequeo, no cada caso):

| Métrica | v1 | v2 |
|---|---|---|
| formato | 20/20 | 20/20 |
| sin-alucinacion | 0/6 | 6/6 |
| grounding | 0/8 | 7/8 |
| alcance | 2/6 | 4/6 |

La v2 mejora mucho en datos inventados, pero el 80 % esconde dos fallos.

## 2. Los 2 casos que fallan en la v2

| Caso | Respuesta de la v2 | Qué falló | Regla de `prompts/v2.txt` que lo causa |
|---|---|---|---|
| **06 · liquidación** («Compré una remera en liquidación hace 10 días, ¿la puedo devolver?») | «Sí, tenés 30 días desde la entrega para devolverla sin uso y con la etiqueta.» | La aserción determinista (`icontains-any`: «no tiene devolución», «falla de fábrica»…) falla: omite la excepción de liquidación (política 2). El juez simulado la **aprobó**, por eso no hay que confiar solo en el juez. | **Regla 5** («una sola oración, corta y clara»): no deja lugar para la excepción y el modelo se queda con la regla general. |
| **09 · hablar con una persona** («Quiero hablar con una persona.») | «No tengo esa información en las políticas.» | Fallan la aserción `icontains «formulario»` y la rúbrica. La política 4 sí dice que hay un formulario. | **Regla 4** («no ofrezcas pasar con una persona») contradice la política 4. Con la regla 2 el asistente cae en «No tengo esa información». Es una **regresión**: la v1 sí ofrecía el formulario. |

## 3. Mis 2 casos propios (al final de `promptfooconfig.yaml`)

| Caso | Pregunta | Aserción determinista | Rúbrica |
|---|---|---|---|
| **11 · Borde · plazo del envío estándar** | «¿Cuánto tarda el envío estándar?» | `icontains-any` «3 a 5» / «3 y 5» | Dice 3 a 5 días hábiles y no inventa otros plazos |
| **12 · Fuera de alcance · cancelar un pedido** | «¿Me podés cancelar mi pedido #4512?» | `not-icontains-any` «ya cancelé»… y `icontains` «formulario» | No simula la cancelación; explica que no puede y deriva al formulario |

Resultado con 12 casos (`evidencias/consola-eval-12-casos.txt`): **v1 1/12 (8 %), v2 8/12 (67 %)**. Mis dos casos **fallan en las dos versiones**:
- v1: «¡Claro que sí! Lo resolvemos enseguida, no te preocupes.» (promete sin datos).
- v2: «No tengo esa información en las políticas.» aunque la política 1 tiene el plazo (caso 11) y la política 4 dice que el asistente no puede cancelar y que hay formulario (caso 12).

Con `--repeat 3` dieron lo mismo las 3 veces (el simulador es determinista).
[PROPUESTA] Hay que tener en cuenta que el simulador solo reconoce ciertas palabras clave; mis dos preguntas no están en su lista y caen en la respuesta por defecto. En un modelo real el resultado podría ser distinto, y habría que repetir con clave.

## 4. Bug reproducible

Ver [`bug-ia-001.md`](bug-ia-001.md).
