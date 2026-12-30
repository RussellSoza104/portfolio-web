---
lang: en
name: NeoGrama
subtitle: Tracking the progress of labor
technologies: React · TypeScript · .NET · PostgreSQL
status: Personal project in local testing
screenshot: /images/neograma.webp
order: 1
summary:
  - I built a web application that digitizes the partograph, a chart healthcare professionals use to track the progress of labor. The application plots measurements and exports the chart as a PDF that preserves the layout of the original paper form.
---

## How NeoGrama started

The idea for NeoGrama came from a doctor who described the challenges of filling out a partograph by hand. To draw the alert curve, he had to add up time intervals and plot each point precisely on a grid.

We developed the first version as part of a group thesis at Hospital Escuela Regional Santiago de Jinotepe. I wrote the code for the applications and the section of the thesis explaining how the partograph works.

## Defining the requirements

I studied guidelines from Nicaragua’s Ministry of Health, spoke with healthcare professionals, and reviewed partographs from **more than 100 medical records**. The guidelines helped me define what the application needed to display. The records showed me how staff used the form in practice.

## Reproducing the chart in a PDF

I used Recharts to display measurements and reference curves on screen. In the PDF, each point had to line up with the grid on the original form. Even a small shift could place a measurement at the wrong time.

I used an image of the form as the background and drew the chart over it with SkiaSharp. The most time-consuming part was measuring the grid and mapping each timestamp and value to an exact position on the page.

## The current version

I rebuilt NeoGrama as a personal project without reusing the thesis code. I redesigned the interface with React and TypeScript and reorganized the .NET backend.

## Application design

I structured the backend as a monolith and applied hexagonal architecture principles to keep business rules separate from PostgreSQL data access and external service integrations.

I separated permission to collaborate on a record from responsibility for it. Users can grant a colleague access while remaining responsible for the record. Each organization decides whether its users can share records externally.

**Status** · Internal testing in a local environment
