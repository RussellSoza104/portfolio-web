# Russell Soza · Portafolio profesional

[Español](#español) · [English](#english) · [Notas de implementación](#notas-de-implementación)

## Español

**Navegación** · Inicio · Sobre mí · Experiencia · Proyectos · Contacto · Descargar CV

### Inicio

HOLA, SOY RUSSELL SOZA

**Ingeniero de software**

Mi trabajo empieza por entender el problema. Tengo **3 años de experiencia** desarrollando software empresarial, integrando servicios y resolviendo incidentes en producción.

**Conoce mi perfil →**

### Sobre mí

`> cat sobre_mi.txt`

Soy ingeniero en Computación por la Universidad Nacional de Ingeniería de Nicaragua. Me enamoré de la informática por la libertad de crear, experimentar y convertir ideas en software.

Una de las cosas que más disfruto de mi profesión es enfrentarme a problemas que todavía no sé resolver. Me gusta investigar, hacer preguntas y entender cómo encajan las distintas partes de un sistema.

Trabajar con personas de distintas áreas me ha enseñado a escuchar, explicar decisiones técnicas y compartir lo que aprendo con mis compañeros.

Quiero seguir creciendo en arquitectura y seguridad de software, asumir mayores responsabilidades técnicas y, con el tiempo, liderar equipos de desarrollo.

`> cat tecnologias.txt`

- **Backend** · C# · .NET · REST · SOAP · Dapper
- **Frontend** · React · Next.js · TypeScript · JavaScript
- **Datos** · SQL Server · PostgreSQL
- **Azure** · Service Bus · Application Insights · Entra ID
- **Herramientas** · Azure DevOps · SoapUI
- **Aprendiendo** · Astro · Codex · Agentes de IA

`> cat idiomas.txt`

- **Español** · Nativo
- **Inglés** · Intermedio · 5 años de formación en Keiser

### Experiencia

`> cat experiencia.txt`

#### Grupo Monge

**Ingeniero de desarrollo** · 2024 – actualidad · Híbrido  
**Pasante** · Octubre de 2023 – abril de 2024

Comencé en Grupo Monge como pasante y, al finalizar mis prácticas, me incorporé como ingeniero de desarrollo. Desde entonces he trabajado en la creación, integración y modernización de sistemas utilizados en distintos países de Centroamérica.

#### Desarrollo y modernización

He desarrollado microservicios y API en .NET, migrado servicios de .NET Core a .NET 10 y participado en la separación de los servicios y las bases de datos regionales por país.

#### Implementación regional

Participé en la implementación del nuevo módulo de crédito en **Honduras y El Salvador**. Me encargué de integrar los nuevos burós de crédito en ambos países. En los **cinco países** donde opera la plataforma, he desarrollado y mantenido integraciones con proveedores mediante API REST y servicios SOAP.

#### Investigación de incidentes

Utilizo Application Insights, SQL Server y reportes XML para investigar incidentes en producción. Cuando una evaluación crediticia da un resultado inesperado, comparo el reporte del buró con los datos enviados al motor de decisiones, reviso la regla aplicada y explico mis hallazgos a gerentes y analistas de crédito.

#### Planificación técnica

Colaboro con los equipos de producto y negocio para definir requerimientos y estimar el esfuerzo de cada cambio. Coordino con el equipo de infraestructura qué servicios deben pasar a producción.

### Proyectos

#### NeoGrama · Seguimiento del trabajo de parto

Desarrollé una aplicación web que digitaliza el partograma, un registro que utiliza el personal sanitario para seguir la evolución del trabajo de parto. La aplicación genera gráficas y permite exportarlas en PDF conservando el formato original.

**Tecnologías** · React · TypeScript · .NET · PostgreSQL  
**Estado** · Proyecto personal en pruebas locales

**Ver cómo lo desarrollé →**

### NeoGrama · Página de detalle

**← Volver a proyectos**

#### El origen de NeoGrama

La idea de NeoGrama surgió cuando un médico me explicó las dificultades de completar el partograma a mano. Para trazar la curva de alerta, debía sumar intervalos de tiempo y ubicar cada punto con precisión en la cuadrícula.

Desarrollamos la primera versión como parte de una tesis grupal en el Hospital Escuela Regional Santiago de Jinotepe. Me encargué de programar las aplicaciones y de explicar el funcionamiento del partograma en el marco teórico.

#### Cómo definí los requisitos

Estudié la normativa del Ministerio de Salud de Nicaragua, consulté a profesionales de la salud y revisé los partogramas de **más de 100 expedientes**. La normativa me sirvió de guía para definir qué debía representar la aplicación. Los registros me ayudaron a entender cómo se usaba el formulario en la práctica.

#### El reto de reproducir la gráfica en PDF

En pantalla usé Recharts para mostrar las mediciones y las curvas de referencia. En el PDF, cada punto debía coincidir con una casilla del formulario original. Un pequeño desplazamiento podía situar una medición en la hora equivocada.

Usé una imagen del formulario como fondo y dibujé la gráfica sobre ella con SkiaSharp. La parte más laboriosa fue medir la cuadrícula y traducir cada hora y cada valor a una posición exacta en la página.

#### La versión actual

Reescribí NeoGrama como proyecto personal, sin reutilizar el código de la tesis. Rediseñé la interfaz con React y TypeScript y reorganicé el backend en .NET.

#### Organización de la aplicación

Organicé el backend como un monolito y apliqué principios de arquitectura hexagonal para separar las reglas de negocio del acceso a PostgreSQL y de las integraciones con servicios externos.

Separé los permisos de colaboración de la responsabilidad sobre cada registro. Así, una persona puede dar acceso a un compañero y seguir a cargo del registro. Cada organización decide si permite compartir registros con usuarios externos.

**Estado** · En pruebas locales internas

**← Volver a proyectos**

### Contacto

`> cat contacto.txt`

#### Hablemos

Estoy buscando nuevas oportunidades donde pueda aportar mi experiencia como ingeniero de software y seguir creciendo profesionalmente.

Si tienes una vacante o un proyecto en mente, me gustaría conocer tu propuesta.

`> cat disponibilidad.txt`

- **Ubicación** · Nicaragua (UTC−6)
- **Modalidad** · Remoto e híbrido
- **Alcance** · Nacional e internacional
- **Colaboración** · Empleo y proyectos freelance

`> cat enlaces.txt`

[russell.soza.dev@gmail.com](mailto:russell.soza.dev@gmail.com) · Copiar correo  
LinkedIn · Descargar CV · GitHub · WhatsApp · Teléfono · Instagram

`> ./enviar-mensaje.sh`

#### contacto.mail · nuevo_mensaje

| Campo | Texto de ejemplo |
|---|---|
| Nombre | Tu nombre |
| Correo electrónico | tu@correo.com |
| Asunto | Motivo de contacto |
| Mensaje | Cuéntame sobre la vacante o el proyecto. |

**Enviar mensaje →**

- **Confirmación** · Gracias por escribirme. Tu mensaje se envió correctamente.
- **Error** · No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por correo.
- **Copia** · Correo copiado.
- **Ventana** · Abrir formulario de contacto / Cerrar formulario de contacto

---

## English

**Navigation** · Home · About · Experience · Projects · Contact · Download CV

### Home

HI, I’M RUSSELL SOZA

**Software Engineer**

I start by understanding the problem. I have **3 years of experience** building enterprise software, integrating services, and resolving production incidents.

**Get to know me →**

### About me

`> cat about_me.txt`

I hold a degree in Computer Engineering from the Universidad Nacional de Ingeniería in Nicaragua. I fell in love with computing because it gave me the freedom to create, experiment, and turn ideas into software.

One of my favorite parts of the job is taking on problems I don’t yet know how to solve. I enjoy digging into the details, asking questions, and figuring out how the pieces of a system fit together.

Working with people across different teams has taught me to listen, explain technical decisions, and share what I learn with my colleagues.

I want to deepen my knowledge of software architecture and security, take on greater technical responsibility, and eventually lead development teams.

`> cat technologies.txt`

- **Backend** · C# · .NET · REST · SOAP · Dapper
- **Frontend** · React · Next.js · TypeScript · JavaScript
- **Data** · SQL Server · PostgreSQL
- **Azure** · Service Bus · Application Insights · Entra ID
- **Tools** · Azure DevOps · SoapUI
- **Currently learning** · Astro · Codex · AI agents

`> cat languages.txt`

- **Spanish** · Native
- **English** · Intermediate · 5 years of study at Keiser

### Experience

`> cat experience.txt`

#### Grupo Monge

**Software Engineer** · 2024 – Present · Hybrid  
**Software Engineering Intern** · October 2023 – April 2024

I joined Grupo Monge as an intern and moved straight into a software engineering role when my internship ended. Since then, I’ve built, integrated, and modernized systems used across Central America.

#### Development and modernization

I’ve built microservices and APIs in .NET, migrated services from .NET Core to .NET 10, and helped split regional services and databases into separate deployments for each country.

#### Regional rollout

I helped roll out a new credit module in **Honduras and El Salvador** and was responsible for integrating new credit bureaus in both countries. Across the **five countries** where the platform operates, I’ve built and maintained integrations with providers using REST APIs and SOAP services.

#### Production troubleshooting

I use Application Insights, SQL Server, and XML reports to investigate production incidents. When a credit assessment produces an unexpected result, I compare the credit bureau report with the data sent to the decision engine, review the rule it applied, and explain my findings to credit managers and analysts.

#### Technical planning

I work with product and business teams to define requirements and estimate the effort involved in each change. I coordinate with the infrastructure team to identify which services to deploy to production.

### Projects

#### NeoGrama · Tracking the progress of labor

I built a web application that digitizes the partograph, a chart healthcare professionals use to track the progress of labor. The application plots measurements and exports the chart as a PDF that preserves the layout of the original paper form.

**Technologies** · React · TypeScript · .NET · PostgreSQL  
**Status** · Personal project in local testing

**See how I built it →**

### NeoGrama · Project details

**← Back to projects**

#### How NeoGrama started

The idea for NeoGrama came from a doctor who described the challenges of filling out a partograph by hand. To draw the alert curve, he had to add up time intervals and plot each point precisely on a grid.

We developed the first version as part of a group thesis at Hospital Escuela Regional Santiago de Jinotepe. I wrote the code for the applications and the section of the thesis explaining how the partograph works.

#### Defining the requirements

I studied guidelines from Nicaragua’s Ministry of Health, spoke with healthcare professionals, and reviewed partographs from **more than 100 medical records**. The guidelines helped me define what the application needed to display. The records showed me how staff used the form in practice.

#### Reproducing the chart in a PDF

I used Recharts to display measurements and reference curves on screen. In the PDF, each point had to line up with the grid on the original form. Even a small shift could place a measurement at the wrong time.

I used an image of the form as the background and drew the chart over it with SkiaSharp. The most time-consuming part was measuring the grid and mapping each timestamp and value to an exact position on the page.

#### The current version

I rebuilt NeoGrama as a personal project without reusing the thesis code. I redesigned the interface with React and TypeScript and reorganized the .NET backend.

#### Application design

I structured the backend as a monolith and applied hexagonal architecture principles to keep business rules separate from PostgreSQL data access and external service integrations.

I separated permission to collaborate on a record from responsibility for it. Users can grant a colleague access while remaining responsible for the record. Each organization decides whether its users can share records externally.

**Status** · Internal testing in a local environment

**← Back to projects**

### Contact

`> cat contact.txt`

#### Let’s talk

I’m looking for opportunities to put my software engineering experience to work and keep growing professionally.

If you’re hiring or have a project in mind, I’d love to hear about it.

`> cat availability.txt`

- **Location** · Nicaragua (UTC−6)
- **Work arrangements** · Remote and hybrid
- **Opportunities** · In Nicaragua and abroad
- **Engagements** · Employment and freelance projects

`> cat links.txt`

[russell.soza.dev@gmail.com](mailto:russell.soza.dev@gmail.com) · Copy email address  
LinkedIn · Download CV · GitHub · WhatsApp · Phone · Instagram

`> ./send-message.sh`

#### contact.mail · new_message

| Field | Placeholder |
|---|---|
| Name | Your name |
| Email address | you@example.com |
| Subject | Reason for reaching out |
| Message | Tell me about the role or project. |

**Send message →**

- **Success** · Thanks for reaching out. Your message was sent successfully.
- **Error** · Your message couldn’t be sent. Please try again or email me directly.
- **Copy** · Email address copied.
- **Window** · Open contact form / Close contact form

---

## Notas de implementación

Estas indicaciones son internas. Los títulos de página, las etiquetas de estado del formulario y los nombres de los bloques sirven de guía editorial.

- **Inicio** · Destacar «software» o «Software» en naranja. Mantener el saludo de terminal y el salto natural del título. Enlazar el botón a `#sobre-mi` en ambos idiomas. Calcular años completos desde octubre de 2023, incluyendo la pasantía.
- **Perfil** · Reservar las tecnologías para Sobre mí. Git queda pendiente de confirmación. Conservar 2024 como inicio del puesto actual sin inferir un mes exacto.
- **Lectura** · Mantener el estilo CRT, con acceso inmediato a la información esencial. Revisar el desplazamiento en móvil y ofrecer una presentación sin animación cuando el visitante prefiera reducir el movimiento.
- **NeoGrama** · Mostrar la tarjeta en la página principal y el caso completo en su propia página. Mantener privados el código y el entorno de prueba. Usar capturas con datos ficticios, sin identificadores reales. Priorizar una comparación de la gráfica web y el PDF.
- **Contacto** · Una terminal de dos columnas. A la izquierda, disponibilidad, correo y enlaces. A la derecha, ventana de correo con barra de título y botón de cierre. El comando abre o reabre el formulario. Apilar ambas columnas en móvil. Mantener visible el correo incluso con la ventana cerrada.
- **Envío** · Priorizar envío directo sin costo adicional. Verificar alojamiento, plan y recepción antes de activar la confirmación. Si se conserva `mailto:`, usar «Abrir borrador de correo» / “Open email draft” y explicar «Revisa y envía el mensaje en tu aplicación de correo» / “Review and send the message in your email app.”
- **Enlaces** · Priorizar correo, LinkedIn y CV. Mostrar solo destinos válidos. Faltan perfiles sociales, números de teléfono y WhatsApp y archivos de CV. Comprobar coherencia de fechas, cargo y correo en ambos idiomas.
- **Pie de página** · © año actual Russell Soza · LinkedIn · GitHub · Instagram · Astro · Tailwind CSS · TypeScript.
