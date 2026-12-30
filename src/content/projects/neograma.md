---
lang: es
name: NeoGrama
subtitle: Seguimiento del trabajo de parto
technologies: React · TypeScript · .NET · PostgreSQL
status: Proyecto personal en pruebas locales
screenshot: /images/neograma.webp
order: 1
summary:
  - Desarrollé una aplicación web que digitaliza el partograma, un registro que utiliza el personal sanitario para seguir la evolución del trabajo de parto. La aplicación genera gráficas y permite exportarlas en PDF conservando el formato original.
---

## El origen de NeoGrama

La idea de NeoGrama surgió cuando un médico me explicó las dificultades de completar el partograma a mano. Para trazar la curva de alerta, debía sumar intervalos de tiempo y ubicar cada punto con precisión en la cuadrícula.

Desarrollamos la primera versión como parte de una tesis grupal en el Hospital Escuela Regional Santiago de Jinotepe. Me encargué de programar las aplicaciones y de explicar el funcionamiento del partograma en el marco teórico.

## Cómo definí los requisitos

Estudié la normativa del Ministerio de Salud de Nicaragua, consulté a profesionales de la salud y revisé los partogramas de **más de 100 expedientes**. La normativa me sirvió de guía para definir qué debía representar la aplicación. Los registros me ayudaron a entender cómo se usaba el formulario en la práctica.

## El reto de reproducir la gráfica en PDF

En pantalla usé Recharts para mostrar las mediciones y las curvas de referencia. En el PDF, cada punto debía coincidir con una casilla del formulario original. Un pequeño desplazamiento podía situar una medición en la hora equivocada.

Usé una imagen del formulario como fondo y dibujé la gráfica sobre ella con SkiaSharp. La parte más laboriosa fue medir la cuadrícula y traducir cada hora y cada valor a una posición exacta en la página.

## La versión actual

Reescribí NeoGrama como proyecto personal, sin reutilizar el código de la tesis. Rediseñé la interfaz con React y TypeScript y reorganicé el backend en .NET.

## Organización de la aplicación

Organicé el backend como un monolito y apliqué principios de arquitectura hexagonal para separar las reglas de negocio del acceso a PostgreSQL y de las integraciones con servicios externos.

Separé los permisos de colaboración de la responsabilidad sobre cada registro. Así, una persona puede dar acceso a un compañero y seguir a cargo del registro. Cada organización decide si permite compartir registros con usuarios externos.

**Estado** · En pruebas locales internas
