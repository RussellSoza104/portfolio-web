---
name: NeoGrama
backend: .NET / Postgresql
platform: Web / Movile
screenshot: /images/neograma.webp
order: 1
draft: false
summary:
  - Aplicación web orientada a digitalizar el registro y seguimiento del trabajo de parto, tomando como referencia el formato de partograma del Ministerio de Salud de Nicaragua.
  - Su objetivo es facilitar al personal sanitario el registro y la visualización de la evolución del trabajo de parto.
---

## $ cat descripcion.txt

Partograma digital para registrar y visualizar la evolución del trabajo de parto según el formato del Ministerio de Salud de Nicaragua.

NeoGrama nació como mi tesis universitaria en el Hospital Escuela Regional Santiago de Jinotepe. Reescribí el sistema desde cero para mejorar su arquitectura y aplicar lo aprendido en Grupo Monge.

## $ cat desafios.txt

- **Visualización de datos.** Integré mediciones tomadas a distintas horas y curvas de alerta en una gráfica interactiva con Recharts.
- **Generación de PDF.** Reproduje la gráfica y los símbolos del partograma desde el servidor con SkiaSharp.
- **Control de acceso.** Separé los permisos de colaboración de la transferencia de custodia para compartir registros sin cambiar al responsable.

## $ cat tecnologias.txt

<dl>
  <dt>Frontend</dt><dd>React 19 · TypeScript · Tailwind CSS</dd>
  <dt>Backend</dt><dd>C# · .NET 10 · EF Core</dd>
  <dt>Base de datos</dt><dd>PostgreSQL</dd>
  <dt>Infraestructura</dt><dd>Docker · Firebase</dd>
</dl>

`[ next ]` Mi objetivo es publicar NeoGrama como software de código abierto.
