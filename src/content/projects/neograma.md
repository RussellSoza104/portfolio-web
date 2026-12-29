---
name: NeoGrama
subtitle: Seguimiento del trabajo de parto
backend: .NET / PostgreSQL
platform: Web
screenshot: /images/neograma.webp
order: 1
draft: false
summary:
  - Analicé cómo se llena en papel el partograma, el registro que usa el personal sanitario para seguir la evolución del trabajo de parto. A partir de ese proceso desarrollé una aplicación web.
---

**NeoGrama nació como mi tesis universitaria en el Hospital Escuela Regional Santiago de Jinotepe.** Estudié el formato en papel del Ministerio de Salud de Nicaragua para entender qué mediciones se anotan, cómo se ubican en la gráfica según la hora y qué símbolos se utilizan. Ese análisis guio el diseño del registro digital y de la versión en PDF. Más adelante reescribí la aplicación para incorporar lo que había aprendido en Grupo Monge.

## Cómo funciona

- **Seguimiento en una gráfica.** Reuní en una misma vista las mediciones tomadas a distintas horas y las curvas de referencia del partograma. Así, el personal sanitario puede consultar cómo evolucionan las mediciones a lo largo del tiempo.
- **Registro en PDF.** Desarrollé la generación de un documento que conserva la gráfica y los símbolos del partograma para poder consultarlo fuera de la aplicación.
- **Colaboración entre usuarios.** Una persona puede dar acceso a un registro para que otra colabore y seguir siendo responsable de él. Transferir esa responsabilidad requiere una acción aparte.

## Cómo lo desarrollé

Construí la interfaz con React y TypeScript, desarrollé los servicios en C# y .NET y utilicé PostgreSQL para almacenar los registros. Para la gráfica interactiva usé Recharts y para reproducirla en el PDF, SkiaSharp.
