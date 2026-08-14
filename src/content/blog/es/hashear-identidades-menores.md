---
title: "Hashear identidades de menores sin perder la trazabilidad"
description: "Cómo el sistema escolar identifica a un estudiante a lo largo de los años sin guardar nunca su DNI en claro."
pubDate: 2026-05-19
lang: es
translationKey: "hashing-identities"
tags: ["privacidad", "escuela", "criptografía"]
---

Un sistema de gestión escolar necesita responder dos preguntas que parecen incompatibles. La primera: ¿este estudiante es el mismo que estaba matriculado el año pasado? La segunda: si alguien copia la base de datos, ¿puede saber de qué niño hablamos?

La respuesta habitual es guardar el DNI y confiar en el control de accesos. Nos parece insuficiente: el control de accesos falla, y cuando falla el daño ya es irreversible.

## Lo que hacemos

Guardamos un identificador derivado, no el documento. El proceso tiene tres partes.

1. **Sal por institución.** Cada colegio tiene una sal aleatoria de 32 bytes que se genera al darlo de alta y no sale del servidor. Dos colegios que registren al mismo estudiante producen identificadores distintos, así que cruzar dos bases filtradas no revela nada.
2. **Derivación lenta.** Usamos Argon2id en lugar de SHA-256. Un DNI peruano tiene ocho dígitos: el espacio completo son cien millones de combinaciones, que una GPU con SHA-256 recorre en segundos. Con Argon2id calibrado a 64 MB de memoria, el mismo ataque deja de ser práctico.
3. **Truncado deliberado.** Nos quedamos con 128 bits. Suficiente para que no haya colisiones en un padrón de miles de estudiantes, y menos material del necesario para un ataque de fuerza bruta.

## Lo que perdemos

Conviene decirlo claro, porque nadie lo dice: esto tiene un costo.

No se puede buscar a un estudiante escribiendo su nombre parcial en un buscador. La secretaria necesita el documento completo para encontrar el registro. Al principio esto generó resistencia, y es una fricción real que hay que reconocer antes de proponerla.

Lo resolvimos con un índice de búsqueda cifrado que vive en el dispositivo de quien tiene permiso, y se reconstruye al iniciar sesión. Funciona, pero es más código, más cosas que pueden romperse y más que explicar en la capacitación.

> Cada garantía de privacidad se paga con comodidad. Fingir lo contrario es cómo terminan los sistemas que prometen seguridad y no la entregan.

## Por qué lo publicamos

El código de derivación está en nuestro repositorio con los parámetros que usamos en producción. Si encuentras un error, es más útil para todos que lo encuentres ahora.
