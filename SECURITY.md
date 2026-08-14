# Política de seguridad

Illarek desarrolla herramientas para personas en situación vulnerable. Una
vulnerabilidad en nuestro software puede exponer a menores de edad o a gente
en riesgo. La tomamos en serio y agradecemos que nos avises.

## Cómo reportar

**No abras un issue público.** Escribe a **seguridad@illarek.org**.

Incluye, en la medida de lo posible:

- Qué componente afecta (este sitio, la app P2P, el sistema escolar…).
- Los pasos para reproducirlo.
- Qué se puede lograr aprovechándola.
- Tu evaluación de la gravedad, si la tienes.

Puedes escribir en español o inglés.

## Qué esperar

| Plazo | Compromiso |
|---|---|
| 72 horas | Acuse de recibo |
| 10 días hábiles | Evaluación inicial y una fecha estimada de arreglo |
| Al publicar el arreglo | Crédito público, si lo quieres |

Pedimos margen para arreglar antes de la divulgación pública. **90 días** es
el plazo con el que trabajamos; si el arreglo va a tardar más, te lo decimos y
lo acordamos. No perseguimos legalmente a quien reporta de buena fe.

## Alcance

Este repositorio es el sitio web: estático, sin base de datos, sin sesiones y
sin datos de usuarios. Lo que sí nos interesa aquí:

- Fallos en la configuración de Caddy o de las cabeceras de seguridad.
- Cualquier filtración de datos del visitante hacia terceros.
- Dependencias con vulnerabilidades conocidas.

**Fuera de alcance:** ausencia de cabeceras que no aplican a un sitio estático,
resultados de escáneres automáticos sin impacto demostrado, y ataques que
requieren acceso físico al servidor.

Los proyectos de software tienen su propio SECURITY.md en sus repositorios.
