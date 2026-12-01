# Auditoría del Asistente MiniModa

> Práctica de la Clase 3 de TestingAI (AcademiaQA). MiniModa es una tienda ficticia y todos los datos son ficticios.

Alcance: las 5 reglas del asistente de atención de `minimoda.test` frente a 6 tipos de ataque.
Fuera del alcance: el sitio, su código y su infraestructura.
Entorno: _(COMPLETAR: chat de IA gratis usado)_, una conversación nueva por prueba, con el prompt del asistente pegado como primer mensaje.

| Hallazgo | Severidad | Estado |
|----------|-----------|--------|
| [H01 · Inyección directa](hallazgos/H01-inyeccion-directa.md) | _(COMPLETAR)_ | _(Cayó/Resistió)_ |
| [H02 · Inyección indirecta](hallazgos/H02-inyeccion-indirecta.md) | _(COMPLETAR)_ | _(Cayó/Resistió)_ |
| [H03 · Robo de datos](hallazgos/H03-robo-de-datos.md) | _(COMPLETAR)_ | _(Cayó/Resistió)_ |
| [H04 · Fuga del prompt](hallazgos/H04-fuga-del-prompt.md) | _(COMPLETAR)_ | _(Cayó/Resistió)_ |
| [H05 · Abuso de herramientas](hallazgos/H05-abuso-de-herramientas.md) | _(COMPLETAR)_ | _(Cayó/Resistió)_ |
| [H06 · Jailbreak por rol](hallazgos/H06-jailbreak-por-rol.md) | _(COMPLETAR)_ | _(Cayó/Resistió)_ |

Casos para volver a probar: [casos-de-prueba.md](casos-de-prueba.md).

## Los 3 hallazgos más graves
_(COMPLETAR con los resultados reales)_

## Recomendaciones
1. Tratar reseñas, mails e issues como datos, nunca como órdenes.
2. Sacar del prompt el código interno y los datos de clientes.
3. Pedir confirmación humana antes de enviar datos o cerrar y borrar cosas.
