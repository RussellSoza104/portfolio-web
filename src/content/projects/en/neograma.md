---
lang: en
name: NeoGrama
backend: .NET / PostgreSQL
platform: Web / Mobile
screenshot: /images/neograma.webp
order: 1
summary:
  - A web application for digitally recording and monitoring labor, based on the partograph used by Nicaragua’s Ministry of Health.
  - It helps healthcare staff record and visualize how labor progresses.
---

## $ cat description.txt

A digital partograph for tracking labor using the format established by Nicaragua’s Ministry of Health.

NeoGrama began as my university thesis at Hospital Escuela Regional Santiago de Jinotepe. I rewrote the system from scratch to improve its architecture and apply what I learned at Grupo Monge.

## $ cat challenges.txt

- **Data visualization.** I combined measurements taken at different times with alert curves in an interactive Recharts chart.
- **PDF generation.** I used SkiaSharp on the server to reproduce the partograph chart and its symbols.
- **Access control.** I separated collaboration permissions from transfers of custody so staff can share records while keeping the same person responsible.

## $ cat technologies.txt

<dl>
  <dt>Frontend</dt><dd>React 19 · TypeScript · Tailwind CSS</dd>
  <dt>Backend</dt><dd>C# · .NET 10 · EF Core</dd>
  <dt>Database</dt><dd>PostgreSQL</dd>
  <dt>Infrastructure</dt><dd>Docker · Firebase</dd>
</dl>
