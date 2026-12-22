# Clase 2: Meter una IA en tu producto por API (viernes 11/12/2026)

- [Presentación](https://ramiaguero.github.io/material-clases-ia/02-ia-por-api/presentacion.html)
- [Transcripción](transcripcion.md)
- [La función del chatbot](ejemplo-chatbot/netlify/functions/chat.mjs)

## Las tres cosas que ofrece cada empresa

La **app** (suscripción), el **agente** (hace tareas, suele venir con la suscripción) y la **API** (para meter la IA en tu producto, se paga por uso y aparte). La suscripción no te da API.

> Los precios de la presentación son los del 11/12/2026. Después salieron Claude Opus 5.6 y Sonnet 5.6, al mismo precio que los 5.5. Confirmá precios antes de calcular.

## Pedidos para pegarle a Claude Code

Armar el chatbot:

```text
Armame un chatbot con la API de Claude en una función de Netlify. La clave va como variable de entorno, nunca en la página.
Que responda solo sobre mi producto, en voseo y breve, con tope de tokens por respuesta, límite de mensajes por usuario por día y solo con login.
Antes de elegir modelo, tope y esfuerzo, preguntame.
```

Calcular el costo:

```text
Mirá la página de precios de la API que vamos a usar y calculá cuánto me sale con mi uso real.
Preguntame cuántos usuarios tengo y cuántas consultas hace cada uno por mes.
```

Probar el modelo chico:

```text
Te paso 20 preguntas reales de mis clientes. Probalas en el modelo más chico, calificá cada respuesta y decime si alcanza o hay que subir un escalón.
```

Intentar romperlo antes de publicar:

```text
Desplegá dos agentes, uno Sonnet y uno Opus, que actúen como usuarios e intenten romper mi aplicación de distintas maneras.
```

## Cinco protecciones antes de publicar

1. Tope de gasto en el panel del proveedor.
2. Tope por respuesta (`max_tokens`) y límite de mensajes por usuario por día.
3. Solo con login.
4. Instrucciones cerradas: responde solo sobre tu producto y no revela sus instrucciones.
5. Sin datos sensibles.

El ejemplo de `chat.mjs` es el de la clase: trae el tope por respuesta, pero **no** el login ni el límite por día. Agregalos antes de publicar.

## Tarea

1. Elegí un lugar de tu curso o producto donde una IA aportaría.
2. Calculá cuánto te costaría con tu uso real.
3. Anotá 20 casos reales para probarlos con un modelo chico.
