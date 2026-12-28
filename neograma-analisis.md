# NeoGrama 2 · Inventario técnico

Revisión estática de los repositorios locales en ../Neograma. Las rutas siguientes son relativas a cada repositorio. El inventario describe el código disponible y las dependencias declaradas. No acredita uso hospitalario, validación clínica, conformidad normativa ni despliegue.

## neograma-frontend

- package.json declara React 19, TypeScript 5.9, Vite 7, React Router 7, Tailwind CSS 4, Radix UI, Lucide y Framer Motion. Los scripts incluyen compilación con TypeScript y Vite y análisis con ESLint.
- Datos y formularios. Axios, TanStack Query y sus herramientas de persistencia, Zustand, React Hook Form y Zod. La persistencia de consultas por sí sola no confirma edición sin conexión.
- src/modules separa administración, autenticación, inicio, notificaciones, organizaciones, partogramas, perfil y soporte. El soporte incluye bandeja de solicitudes, detalle y formulario de reporte.
- Internacionalización mediante i18next y react-i18next. public incluye manifest.webmanifest y firebase-messaging-sw.js para mensajería web.
- src/modules/partographs/pages/views contiene las vistas de seguimiento e historial. Los componentes incluyen indicadores de estado, temporizador, tabla de vigilancia, resumen, asignación, permisos y exportación.
- src/modules/partographs/lib/PartographChartHelper.ts convierte fechas a horas relativas a la primera dilatación registrada, adapta la escala de frecuencia cardíaca fetal, agrupa y ordena puntos. components/chart/PartographChart.tsx y CustomSymbols.tsx presentan las series y las curvas con Recharts.

## NeoGramaWebService

Los proyectos comparten el prefijo NeoGramaWebService. y apuntan a .NET 10.

- Api/Controllers/v1 contiene 17 controladores. Api/Extensions concentra la configuración de autenticación, CORS, base de datos, dependencias, datos iniciales y Swagger.
- Domain contiene entidades y DTO de solicitudes y respuestas. Application organiza servicios e interfaces. Infrastructure incluye repositorios, migraciones, datos iniciales y gráficos. Utils es un proyecto separado de utilidades.
- Api/Extensions/DBExtension.cs configura PostgreSQL mediante Npgsql y EF Core. AuthenticationExtensions.cs configura JWT Bearer. El proyecto también declara Identity y autenticación con Google.
- Application/Services/PartographService.cs concentra creación, consulta paginada, asignación, transferencia de custodia, pausa, reanudación, cierre, archivo, historial, resumen, marcado de registros incompletos y generación de PDF.
- Application/Services/PartographSharingService.cs separa consulta de acceso, revisión del destinatario, concesión, listado, actualización y revocación de permisos. Existen servicios específicos para organizaciones, solicitudes, membresías y roles.
- Application/Helpers/CurvesGenerator.cs genera curvas. Infrastructure/Graphics contiene ChartGraphics.cs, PartographSymbolsDrawer.cs y WorkflowGraphics.cs. La generación del documento usa SKDocument.CreatePdf de SkiaSharp.
- Integraciones declaradas en los proyectos de .NET incluyen Firebase Admin, Resend, SendGrid y Telegram.Bot. Se requiere comprobar en ejecución cuáles están habilitadas. docker-compose.yml define una imagen de la API.

## Comprobaciones pendientes

Con datos ficticios, comparar pantalla y PDF para observaciones simultáneas y cambios de día. Comprobar el acceso después de revocar permisos y transferir la custodia. Confirmar por separado las pruebas con personal de salud, el estado del despliegue y la disponibilidad de una demostración pública.
