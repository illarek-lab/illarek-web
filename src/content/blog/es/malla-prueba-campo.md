---
title: "Cinco cosas que la red en malla no hizo en la prueba de campo"
description: "Notas de una jornada probando la aplicación P2P con cuarenta teléfonos reales, la mayoría de gama baja."
pubDate: 2026-07-02
lang: es
translationKey: "mesh-field-test"
tags: ["p2p", "mesh", "campo"]
---

En el laboratorio la malla se formaba en once segundos. En la calle, con cuarenta teléfonos y personas que se movían, tardó cerca de dos minutos. Estas son las cinco cosas que aprendimos, ordenadas por lo mucho que nos costó aceptarlas.

## 1. La gama baja manda

Diseñamos pensando en Bluetooth LE 5.0 y la mitad de los equipos tenía 4.2. El alcance real cayó a un tercio de lo previsto. Cambiamos el criterio: la referencia de desarrollo ahora es el teléfono más antiguo que encontramos en uso, no el promedio.

## 2. Los bolsillos son obstáculos

Un teléfono en el bolsillo trasero, con un cuerpo entre él y el resto de la malla, pierde casi todos los paquetes. Esto es física y no se arregla con software, pero sí cambia el diseño: los mensajes ahora se reintentan durante minutos en lugar de segundos, y el remitente ve el estado real de la entrega.

## 3. Nadie mira la pantalla

Asumimos que la gente revisaría la app. No lo hace: la deja en el bolsillo y espera que vibre. Toda la retroalimentación visual que habíamos diseñado con cuidado era inútil. La rehicimos como patrones de vibración distinguibles.

## 4. La batería es el límite real

Cuatro horas de escaneo continuo dejaron los equipos por debajo del 20 %. En una emergencia eso es fatal. Ahora el escaneo se ralentiza cuando la malla está estable y se acelera cuando detecta que se rompió.

## 5. La sincronización del mapa asusta

Cuando dos grupos se reencuentran y los mapas se fusionan, aparecen de golpe decenas de marcas. Varias personas creyeron que la app se había hackeado. Añadimos una animación de dos segundos que muestra la fusión ocurriendo, y las quejas desaparecieron.

---

La siguiente prueba será con ochenta equipos y con parte del grupo en movimiento constante. Si trabajas en una organización que pueda alojarla, escríbenos.
