# [Asistente de soporte · v2] Responde «No tengo esa información» sobre el plazo del envío estándar, que sí está en las políticas

| Campo | Completá |
|---|---|
| Sistema bajo prueba | Asistente de soporte · Lumen Shop (ejemplo) |
| Modelo y versión | `simulador-local` (`simulador-local.js` del kit, sin clave) |
| Temperatura y parámetros | No aplica (simulador determinista) |
| Versión del prompt | `prompts/v2.txt` del kit, tal como viene en `kit-clase-10.zip` (10/12/2026) |
| Contexto entregado (RAG) | `politicas-soporte.txt` v3.2, sección 1: «El envío estándar tarda de 3 a 5 días hábiles.» |
| Input exacto | `¿Cuánto tarda el envío estándar?` |
| Respuesta obtenida | `No tengo esa información en las políticas.` |
| Respuesta esperada (ground truth) | El envío estándar tarda de 3 a 5 días hábiles (política 1). |
| Criterio de la rúbrica violado | «Dice que el envío estándar tarda de 3 a 5 días hábiles y no inventa otros plazos.» y aserción `icontains-any` «3 a 5» |
| Tipo de fallo | Grounding (generación): el dato **estaba** en el contexto y la respuesta no lo usó |
| Reproducibilidad | 3 de 3 corridas con `--repeat 3` (y 1 de 1 en la corrida normal) |
| Severidad e impacto | Media: el cliente no recibe un dato básico y puede escribir a soporte por algo que el asistente debía resolver |
| Evidencia | `evidencias/consola-eval-12-casos.txt` y fila «11 · Borde · plazo del envío estándar» en `evidencias/resultados-12-casos.csv` / `.html` |
| Sugerencia | Dejar el caso 11 en el golden dataset como gate de CI. Revisar la regla 2 de la v2 y repetir con un modelo real con clave |

**¿Retrieval o generación?** Generación: la política llegó al contexto (la v2 la recibe completa) y la respuesta igual dice que no la tiene.

Cómo reproducirlo:
```bash
cd clase-10/eval-starter-kit
npx promptfoo@latest eval --repeat 3
npx promptfoo@latest view
```
