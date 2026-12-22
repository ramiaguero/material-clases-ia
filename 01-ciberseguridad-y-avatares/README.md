# Clase 1: Ciberseguridad y avatares con IA (viernes 4/12/2026)

- [Presentación: ciberseguridad](https://ramiaguero.github.io/material-clases-ia/01-ciberseguridad-y-avatares/ciberseguridad.html)
- [Presentación: avatares](https://ramiaguero.github.io/material-clases-ia/01-ciberseguridad-y-avatares/avatares.html)
- [Transcripción](transcripcion.md)

## Ciberseguridad: lo que hay que hacer

1. **Primero el mail.** Desde ahí se recuperan todas las demás cuentas.
2. **Una clave distinta por cuenta**, larga, guardada en un gestor de contraseñas.
3. **Verificación en dos pasos** en mail, cobros, redes, GitHub, hosting y tu cuenta de IA.
4. **Nadie te pide tu código.** Si hay urgencia, miedo o premio, frená y verificá por otro canal.
5. **Equipo actualizado y copias** de lo importante (al menos dos, una fuera de tu compu).

## Antes de publicar algo hecho con Claude

- [ ] Las claves no están en el código ni en el chat.
- [ ] El repositorio es privado.
- [ ] Lo que se vende pide login real (un link difícil de adivinar no protege).
- [ ] Los pagos se confirman por webhook.
- [ ] Probé con datos de prueba.
- [ ] Tengo un commit o una copia para volver atrás.

Si una clave se expuso, aunque sea una vez, **rotala**. Borrarla no alcanza.

## Comando

En Claude Code, para ver y definir qué puede y qué no puede hacer:

```text
/permissions
```

Ejemplo de regla para que nunca lea tu archivo de claves (`.claude/settings.json` de tu proyecto):

```json
{
  "permissions": {
    "deny": ["Read(./.env)", "Read(./.env.*)"]
  }
}
```

## Avatares: el guion de la prueba

El mismo texto en todas las herramientas, vertical 9:16, de 20 a 30 segundos, sin editar después:

```text
Hola, ¡gracias por tu compra! Me alegra mucho que hoy empieces el curso de fotografía con el celular.
En unos minutos te llega un mail con tu acceso. Si tenés cualquier duda, escribime por WhatsApp. ¡Nos vemos adentro!
```

Se puntúa de 1 a 5: realismo del rostro, sincronización de labios, voz y acento, naturalidad y fallas visibles.

Los precios de las presentaciones son los del 4/12/2026. Confirmalos antes de pagar.
