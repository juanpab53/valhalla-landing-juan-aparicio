# PROMPTS.md — Historial de conversación

Registro de los prompts enviados durante el desarrollo de la landing page Valhalla. Cada entrada sigue esta estructura:

1. Propósito de la sección
2. Prompt enviado
3. Técnica aplicada
4. Resumen de la respuesta

## Entrada 1

**Revisión de semántica y estructura del HTML**

### Propósito de la sección 
Obtener una auditoría de la semántica y la estructura del HTML de la landing page de Valhalla (header, hero, about, services, faq, testimonials, pricing y footer) antes de aplicar estilos y JavaScript. Además, dejar iniciado este archivo como bitácora de la conversación.

### Prompt enviado
Quiero que revises la semántica y estructura del siguiente html: [Se adjuntó el documento HTML completo de la página "Valhalla", lang="es"]  
No solo debes revisarla, debes crear un archivo llamado PROMPTS.md, donde vamos a guardar un historial de la conversación, la cual se registrará de la siguiente manera:  
Propósito de la sección. El prompt que te envié. Técnica aplicada (rol, contexto, tarea, restricciones, formato de salida, ejemplos). Un resumen de tu respuesta.

### Técnica aplicada

| Elemento | ¿Aplicado? | Detalle |
| --- | --- | --- |
| Rol | No | No se asignó un rol explícito (p. ej. "actúa como experto en accesibilidad web"). |
| Contexto | Sí | Se adjuntó el HTML completo, con lang="es" y comentarios que indican que la sección de precios está pendiente. |
| Tarea | Sí | Revisar semántica y estructura y crear el archivo PROMPTS.md. |
| Restricciones | Parcial | 	Se limita al HTML (semántica y estructura), pero no se fijaron criterios como nivel WCAG, alcance (¿solo HTML o también CSS?) ni extensión.
| Formato de sálida | Sí | Se definió una plantilla de 4 campos para cada entrada del archivo. |
| Ejemplos | No | No se incluyó un ejemplo de entrada ya rellenada. |

### Resumen de la respuesta
Se revisó el HTML y se concluyó que la base es sólida (uso correcto de header, nav, main, section, footer, details/summary, jerarquía h1 → h2 → h3 e imágenes decorativas con alt=""), con los siguientes puntos a corregir:

`Críticos / importantes:`

- Los id de los títulos (about-title, services-title, etc.) no se usan; las secciones deberían usar aria-labelledby en lugar de aria-label="Sección …".
- Inputs de correo sin `<label>` (solo placeholder) y formularios sin action.
- La sección FAQ no tiene un `<h2>` propio, y el id="faq-title" pertenece al título del boletín. Además mezcla dos contenidos (FAQ y boletín) y tiene container anidado.
- div#bulletin con aria-label pero sin rol: el atributo se ignora. Debería ser `<section>` o `<aside>`.
- Menú duplicado (desktop y mobile) dentro del mismo `<nav>`: riesgo de lectura doble en lectores de pantalla.
- Controles del carrusel: enlaces estáticos (#slide-1 y #slide-3) que no implementan "anterior/siguiente"; además aria-label y alt redundantes, y el div con aria-label sin rol.
- Sección #pricing vacía pero enlazada en el menú (landmark vacío y ancla sin contenido).
- Falta enlazar la hoja de estilos y añadir `<meta name="description">`; el `<title>` es poco descriptivo.

`Menores:`

- Imágenes con alt incorrecto o redundante ("Testimonio 1", "Icono de menú" junto a aria-hidden); usar alt="" en decorativas y describir las significativas.
- Testimonios: es más correcto figure > blockquote + figcaption (en ese orden) y evitar comillas rectas dentro del `<p>` del blockquote.
- aria-label innecesario en `<footer>` y en el enlace de marca; `<small>` para el copyright; flecha "→" y "↑" dentro de aria-hidden.
- Eyebrow "Cómo funciona" no coincide con el enlace de navegación "Servicios".
- Mejoras opcionales: skip link, width/height y loading="lazy" en imágenes, autocomplete="email", limpiar el comentario sobrante del footer.