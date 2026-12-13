/**
 * Proyectos - Jhamile Macavilca
 * Solo se describe lo que existe en el código de cada proyecto.
 * githubUrl / demoUrl en null = el botón no se muestra.
 * live: true = el proyecto está desplegado y se muestra primero con la etiqueta "En vivo".
 */

const projectsData = [
  {id: "mollet",
    title: "Mollet — API de Billetera Digital",
    categories: ["backend"],
    categoryLabel: "Backend Java + Spring Boot · Proyecto personal",
    thumb: "assets/images/mollet.jpg",
    description: "API REST de una billetera digital en soles: registro, recargas, transferencias seguras entre cuentas, historial paginado y panel de administración.",
    fullDescription: "Mover dinero parece un simple saldo menos monto, pero en producción aparecen problemas reales: dos transferencias al mismo tiempo, reintentos que cobran dos veces o bloqueos entre transferencias cruzadas. Mollet resuelve cada uno con transacciones, bloqueos en la base de datos e idempotencia, y lo comprueba con pruebas contra PostgreSQL real.",
    role: "Proyecto personal: diseño de la API, modelo de datos, reglas de negocio, seguridad, pruebas, Docker y CI.",
    highlights: [
      "Java 21 y Spring Boot 3.5 con PostgreSQL y migraciones Flyway, organizado por funcionalidad (auth, account, movement, user).",
      "Bloqueo pesimista (SELECT … FOR UPDATE) dentro de una transacción para que dos transferencias simultáneas no dejen el saldo negativo.",
      "Header Idempotency-Key: si la app reintenta por un corte de red, se devuelve la transferencia original y no se cobra dos veces.",
      "Prevención de deadlocks bloqueando las cuentas siempre en el mismo orden, y límite diario de envío calculado con la hora de Lima.",
      "Montos con BigDecimal y NUMERIC(19,2), y un CHECK (balance >= 0) en la base de datos como segunda barrera.",
      "Spring Security con JWT y roles USER y ADMIN; errores en formato ProblemDetail y documentación con Swagger.",
      "40 pruebas con JUnit 5, Mockito y Testcontainers, incluida una que lanza 10 transferencias en paralelo; Docker y CI en GitHub Actions."
    ],
    stack: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "JWT", "JUnit 5", "Testcontainers", "Docker", "GitHub Actions"],
    demoLabel: "Swagger en vivo",
    demoUrl: "https://mollet-api.onrender.com/swagger-ui/index.html",
    live: true,
    githubUrl: "https://github.com/jhamile4/mollet",
    architecture: `
  [Cliente / Swagger] ── HTTPS + Bearer JWT ──►  [Spring Security]
                                                   │  valida token y rol
                                                   ▼
                                          [Controller] valida el DTO
                                                   │
                                                   ▼
                                          [Service] @Transactional
                                                   │  reglas, bloqueo,
                                                   │  idempotencia
                                                   ▼
                                  [Spring Data JPA] ──► [PostgreSQL + Flyway]
    `
  },
  {id: "crecio",
    title: "CRECIO — Plataforma para Negocios y Emprendedores",
    categories: ["fullstack"],
    categoryLabel: "Full Stack · Proyecto de tesis",
    thumb: "assets/images/crecio.jpg",
    description: "Sitio público con tiendas de emprendedores y un panel para cada negocio: inventario, ventas, pedidos, finanzas y marketing con IA, con pagos en Stripe.",
    fullDescription: "Plataforma en dos partes. En el sitio público, los clientes encuentran tiendas, compran con Stripe, siguen sus pedidos (delivery o recojo) y dejan reseñas de compras verificadas. En el panel, cada negocio gestiona inventario, ventas, clientes, finanzas y metas, y genera publicaciones con IA que se publican o programan en Facebook e Instagram.",
    role: "Proyecto de tesis: desarrollo de la API, el sitio público y el panel de negocios.",
    highlights: [
      "Tres aplicaciones: API REST en Node.js/Express y dos frontends en React (sitio público y panel), cada uno desplegable por separado.",
      "Base de datos PostgreSQL en Supabase con migraciones versionadas y almacenamiento de imágenes.",
      "Pagos con Stripe, control de stock al vender y seguimiento de pedidos por estado.",
      "Autenticación con JWT y bcrypt, recuperación de contraseña por correo y un negocio por cuenta.",
      "Marketing con IA (Groq / OpenAI): genera textos e imágenes y publica o programa en Facebook e Instagram.",
      "En producción: los frontends en Vercel y la API en AWS EC2 (Ubuntu, Nginx, PM2 y HTTPS con Let's Encrypt)."
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Supabase", "Stripe", "JWT", "AWS EC2"],
    demoLabel: "Ver sitio",
    demoUrl: "https://crecioperu.com/",
    live: true,
    githubUrl: null,
    privateNote: "Repositorio privado de Tecsup. Código disponible a solicitud.",
    architecture: `
  [Sitio público - React]      [Panel de negocios - React]
             │                              │
             └──────────────┬───────────────┘
                            ▼  HTTPS + JWT
                 [API REST - Node.js / Express]
                            │
       ┌────────────┬───────┴──────┬──────────────────┐
       ▼            ▼              ▼                  ▼
  [Supabase      [Stripe]    [Groq / OpenAI]   [Meta: Facebook
   PostgreSQL                 IA de marketing     e Instagram]
   + Storage]
    `
  },
  {
    id: "veterinaria",
    title: "Veterinaria — Microservicios con API Gateway",
    categories: ["backend"],
    categoryLabel: "Backend .NET · Laboratorio de Tecsup",
    thumb: "assets/images/veterinaria.jpg",
    description: "Dos microservicios en ASP.NET Core detrás de un API Gateway con Ocelot: el cliente entra por una sola dirección y el gateway valida el JWT y reenvía cada petición.",
    fullDescription: "Sistema de una clínica veterinaria dividido en microservicios. Veterinaria.Api gestiona propietarios, mascotas, login y roles; Veterinaria.Vacunas expone el catálogo de vacunas. El cliente solo conoce el gateway, que valida el token en las rutas protegidas y reenvía al servicio que corresponde. Los dos servicios no comparten base de datos ni clases, solo la configuración del JWT.",
    role: "Laboratorio del curso de Desarrollo de Aplicaciones Empresariales: desarrollo de los tres servicios, pruebas con Docker y despliegue en la nube.",
    highlights: [
      "API Gateway con Ocelot 25: tabla de rutas por entorno (local, Docker y producción) y validación del JWT antes de reenviar.",
      "API en capas (Entidades, Datos, Negocio, Api) con Entity Framework Core, JWT con roles y contraseñas con BCrypt.",
      "La misma API funciona con SQL Server en local y PostgreSQL en la nube, cambiando solo la configuración.",
      "Probado antes con Docker Compose (PostgreSQL y los 3 servicios): 21 de 21 pruebas correctas a través del gateway.",
      "Desplegado con un Blueprint de Render (3 servicios en Docker) y base de datos PostgreSQL en Neon."
    ],
    stack: ["C#", ".NET 10", "ASP.NET Core", "Ocelot", "Entity Framework Core", "PostgreSQL", "JWT", "BCrypt", "Docker"],
    demoUrl: "https://veterinaria-gateway-jm.onrender.com/gateway/mascotas",
    demoLabel: "API en vivo",
    githubUrl: "https://github.com/jhamile4/Desarrollo-Aplicaciones-Empresariales-Avanzado/tree/main/Semana15",
    live: true,
    architecture: `
                 ┌──────────────────────────────┐
  Cliente ──►    │  GatewayApi (Ocelot)         │  valida el JWT
                 └──────┬───────────────┬───────┘
     /gateway/mascotas  │               │  /gateway/vacunas
     /gateway/auth      ▼               ▼
         [Veterinaria.Api]        [Veterinaria.Vacunas]
          capas + EF Core          catálogo + JWT
                │
                ▼
     [PostgreSQL - Neon]   (SQL Server en local)
    `
  },
  {id: "portafolio-3d",
    title: "Landing Creativa 3D — GSAP y Three.js",
    categories: ["frontend"],
    categoryLabel: "Frontend creativo · Proyecto personal",
    thumb: "assets/images/portafolio-3d.jpg",
    description: "Landing personal con un modelo 3D propio, scroll con parallax, animaciones ligadas al scroll y micro-interacciones, sin perder rendimiento.",
    fullDescription: "Demo de frontend creativo. La idea sale de cómo trabajo: construyo por capas (datos, dominio, API e interfaz). El modelo 3D son cuatro placas apiladas que se separan con el scroll y se ilumina la capa de la que habla el texto.",
    role: "Proyecto personal: diseño, modelo 3D, animaciones, optimización y despliegue.",
    highlights: [
      "Modelo 3D propio en formato .glb, generado por script con Three.js y cargado con GLTFLoader.",
      "La escena 3D se dibuja en un Web Worker (OffscreenCanvas), así el scroll y los clics no se traban.",
      "Animaciones con GSAP y ScrollTrigger, scroll suave con Lenis, cursor personalizado y botones magnéticos.",
      "Respeta la opción del sistema de reducir movimiento e imágenes optimizadas a WebP.",
      "Desplegada en Vercel, con 100 en Lighthouse en escritorio."
    ],
    stack: ["JavaScript", "Three.js", "GSAP", "ScrollTrigger", "Lenis", "Vite", "HTML5", "CSS3"],
    demoLabel: "Ver sitio",
    demoUrl: "https://portafolio-3d-navy.vercel.app/",
    live: true,
    githubUrl: "https://github.com/jhamile4/portafolio-3d",
    architecture: `
  [main.js] ── si el usuario pide reducir movimiento, no anima
      │
      ├──► [sections/]  hero · capas · about · work · experience
      ├──► [effects/]   scroll suave · cursor · magnéticos · tilt
      │
      └──► [three/load-stage] ── postMessage ──► [Web Worker]
                                                  │  OffscreenCanvas
                                                  ▼
                                          [Three.js] modelo .glb,
                                          luces y partículas
    `
  },
  {
    id: "serpecsa",
    title: "SERPECSA — Sitio web corporativo",
    categories: ["frontend"],
    categoryLabel: "Frontend React · Prueba técnica",
    thumb: "assets/images/serpecsa.jpg",
    description: "Sitio web para una empresa de saneamiento ambiental: carrusel de servicios, secciones de la empresa, contacto y un chat de atención que deriva a WhatsApp.",
    fullDescription: "Sitio corporativo desarrollado como prueba técnica en un proceso de selección de prácticas. Presenta los servicios de la empresa (desinsectación, fumigación, desratización, limpieza de tanques y control aviar) con un diseño responsive y llamadas a la acción para solicitar una evaluación.",
    role: "Prueba técnica individual: maquetación, componentes en React y despliegue.",
    highlights: [
      "Aplicación en React 19 con Vite, organizada en componentes.",
      "Carrusel en la portada, secciones de la empresa y de servicios, y formulario de contacto.",
      "Chat de atención y botón flotante que abren WhatsApp con un mensaje inicial.",
      "Diseño responsive con CSS propio y despliegue continuo en Vercel."
    ],
    stack: ["React", "Vite", "JavaScript", "CSS3", "Vercel"],
    demoUrl: "https://project-seleccion-practica.vercel.app/",
    githubUrl: "https://github.com/jhamile4/projectSeleccionPractica",
    live: true,
    architecture: `
  [Vite + React 19]
        │
        ├──► Header / Navbar
        ├──► Hero (carrusel de servicios)
        ├──► Nosotros · Servicios · Contacto
        └──► Chat de atención ──► WhatsApp
        │
        ▼
  [Vercel] despliegue continuo desde GitHub
    `
  },
  {id: "prestafacil",
    title: "PrestaFácil — Sistema de Gestión de Préstamos",
    categories: ["backend", "fullstack"],
    categoryLabel: "Full Stack .NET + React · Proyecto personal",
    thumb: "assets/images/prestafacil.jpg",
    description: "Sistema para una caja o financiera, con API en .NET y app en React: evaluación crediticia, cronograma por sistema francés, cobranza con mora, reportes y pantallas según el rol.",
    fullDescription: "Sistema que cubre todo el ciclo de un préstamo: registro del cliente, simulación, evaluación de capacidad de pago, aprobación, desembolso, cronograma, cobranza con mora y reportes. Cada rol (administrador, asesor y cajero) trabaja en su propia pantalla. Lo diseñé y desarrollé completo, desde los requerimientos y el modelo de datos hasta la interfaz, Docker y la integración continua.",
    role: "Proyecto personal: requerimientos, modelo de datos, backend, frontend, pruebas, Docker y CI.",
    highlights: [
      "Arquitectura en capas (Domain, Application, Infrastructure, API) con ASP.NET Core y Entity Framework Core sobre SQL Server.",
      "Cálculo de cuotas por sistema francés idéntico en C# y en SQL Server; las pruebas detectaron y corrigieron un error de precisión en el script SQL.",
      "Evaluación crediticia automática: tope de 40 % del ingreso neto, máximo 2 préstamos activos, sin cuotas vencidas y segregación de funciones al aprobar.",
      "Pagos aplicados a la cuota más antigua (mora → interés → capital), anulación con reversión y control de concurrencia con ROWVERSION.",
      "Autenticación JWT con roles (Admin, Asesor, Cajero), contraseñas con BCrypt y límite de intentos de login.",
      "Procedimientos almacenados para reportes y un proceso diario de mora con BackgroundService.",
      "Frontend en React con TypeScript, Tailwind CSS y TanStack Query: simulador con evaluación, caja con recibo de cómo se aplicó el pago y reportes con gráficos.",
      "119 pruebas con xUnit y 24 con Vitest; GitHub Actions compila, prueba, revisa vulnerabilidades y levanta SQL Server, API y frontend con Docker Compose para una prueba de humo."
    ],
    stack: ["C#", "ASP.NET Core", "Entity Framework Core", "SQL Server", "React", "TypeScript", "Tailwind CSS", "JWT", "xUnit", "Docker", "GitHub Actions"],
    demoUrl: null,
    githubUrl: "https://github.com/jhamile4/prestafacil",
    architecture: `
  [React + TypeScript] ── JWT Bearer ──►  [ASP.NET Core Web API]
                                               │  Controladores + roles
                                               ▼
                                      [Application] Servicios, DTOs,
                                               │     FluentValidation
                                               ▼
                                      [Domain] Préstamo, Cuota, Pago
                                               │  cálculo y reglas
                                               ▼
                                      [Infrastructure] EF Core + ADO.NET
                                               │
                                               ▼
                                [SQL Server] tablas + procedimientos
    `
  },
  {id: "control-asistencia",
    title: "Control de Asistencia — Laravel + Vue",
    categories: ["backend", "fullstack"],
    categoryLabel: "Full Stack Laravel + Vue · Proyecto personal",
    thumb: "assets/images/control-asistencia.jpg",
    description: "Registro de entrada y salida del personal con cálculo de tardanzas, gestión de empleados por rol y reportes por área. API en Laravel y frontend en Vue 3.",
    fullDescription: "Sistema para que el área de RR.HH. o un supervisor registre la asistencia diaria. Al marcar la entrada calcula los minutos de tardanza según la hora de cada empleado y una tolerancia de 10 minutos. El administrador gestiona a los empleados y los reportes muestran las tardanzas por área y quiénes acumulan más en un rango de fechas.",
    role: "Proyecto personal: modelo de datos, API, frontend y pruebas.",
    highlights: [
      "API REST en Laravel 13 organizada por capas: middleware, Form Requests con mensajes en español, controladores delgados, servicios con las reglas de negocio y API Resources.",
      "Autenticación con Laravel Sanctum, tokens que vencen a las 8 horas, límite de 5 intentos de login por minuto y roles administrador y supervisor.",
      "Reglas de negocio con respuesta 422: una entrada por día, sin marcas en el futuro, salida posterior a la entrada y empleados con historial que se desactivan en lugar de borrarse.",
      "Migraciones con llaves foráneas e índice único, factories y seeder con datos realistas; listados sin el problema N+1 gracias a la carga anticipada.",
      "Reporte por área con LEFT JOIN y GROUP BY que incluye las áreas sin asistencias, y ranking de empleados con más tardanzas.",
      "Frontend en Vue 3 con Composition API y TypeScript: Vue Router con guardia por rol, Pinia para la sesión, interceptores de axios y errores de validación mostrados en cada campo.",
      "31 pruebas con PHPUnit y 9 con Vitest; las pruebas fijan la fecha y la hora para que el cálculo de tardanzas sea reproducible."
    ],
    stack: ["PHP", "Laravel", "Sanctum", "MySQL", "Vue 3", "TypeScript", "Pinia", "Vue Router", "Tailwind CSS", "PHPUnit", "Vitest"],
    demoUrl: null,
    githubUrl: "https://github.com/jhamile4/control-asistencia",
    architecture: `
  [Vue 3 + TypeScript] ── axios + Bearer token ──►  [Laravel API /api/v1]
                                                       │  auth:sanctum, rol, throttle
                                                       ▼
                                              [Form Request] valida
                                                       │
                                                       ▼
                                              [Controller] delega y responde
                                                       │
                                                       ▼
                                              [Service] reglas de negocio
                                                       │
                                                       ▼
                                     [Eloquent / Query Builder] ──► [MySQL]
    `
  },
  {id: "muniapp",
    title: "MuniApp — Reporte de Incidencias Municipales",
    categories: ["fullstack", "movil"],
    categoryLabel: "Web y Móvil · Proyecto integrador en equipo",
    thumb: "assets/images/muniapp.jpg",
    description: "Los ciudadanos reportan incidencias de su comunidad desde la web o el celular, y la municipalidad las gestiona y prioriza desde un panel con apoyo de IA.",
    fullDescription: "Monorepo con dos backends, dos frontends web y una app Android. El ciudadano reporta incidencias con ubicación en el mapa y hace su seguimiento; el personal municipal las gestiona desde un panel administrativo que usa modelos de IA locales (Ollama) para priorizar los reportes, moderar las imágenes y generar reportes en PDF.",
    role: "Integrante de un equipo de 5. Desarrollé parte del frontend web del ciudadano (autenticación con token, panel principal, términos y condiciones) y corregí la carga del mapa en la app Android.",
    highlights: [
      "Backend ciudadano en Java con Spring Boot y backend administrativo en Python con Django REST Framework, ambos con JWT y MySQL.",
      "Frontend del ciudadano en React con TypeScript, mapas con Leaflet y notificaciones en tiempo real con STOMP/SockJS.",
      "App Android en Kotlin con mapas OpenStreetMap.",
      "IA local con Ollama (Llama y LLaVA): priorización de reportes, moderación de imágenes y reportes en PDF.",
      "Integración continua con GitHub Actions."
    ],
    stack: ["Java", "Spring Boot", "Python", "Django REST", "React", "TypeScript", "Kotlin", "MySQL", "Leaflet", "Ollama"],
    demoUrl: null,
    githubUrl: null,
    privateNote: "Repositorio privado de Tecsup. Código disponible a solicitud.",
    architecture: `
  [Web ciudadano - React]   [App Android - Kotlin]   [Panel municipal - React]
            │                        │                         │
            └───────────┬────────────┘                         │
                        ▼                                      ▼
          [Backend ciudadano - Spring Boot]    [Backend admin - Django REST]
                        │                                      │
                        └──────────────────┬───────────────────┘
                                           ▼
                                      [MySQL 8]      [Ollama: Llama / LLaVA]
    `
  },
  {id: "strata-erp",
    title: "Strata ERP — Inventario y Analítica",
    categories: ["fullstack"],
    categoryLabel: "Full Stack · Prototipo",
    thumb: "assets/images/strata-erp.jpg",
    description: "Dashboard de inventario con alertas de reposición, márgenes por producto y vistas distintas según el rol del usuario.",
    fullDescription: "Prototipo de un módulo de inventario con analítica. Registra productos y categorías, clasifica el stock automáticamente según el mínimo configurado y calcula el margen de cada producto. La vista cambia según el rol elegido: el personal de almacén no ve los costos. Es un prototipo: no tiene inicio de sesión y algunos indicadores y reportes son de demostración.",
    role: "Proyecto personal: análisis, diseño y desarrollo.",
    highlights: [
      "Next.js 15 con App Router, React 19 y TypeScript; API Routes para inventario e indicadores.",
      "Prisma ORM sobre PostgreSQL (Supabase) con datos de prueba.",
      "Clasificación automática del stock: normal, reorden o crítico según el stock mínimo.",
      "Costos y márgenes ocultos según el rol (demostración, sin autenticación).",
      "Gráficos con Recharts y documentación de requerimientos, arquitectura y plan de implementación."
    ],
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Recharts"],
    demoUrl: null,
    githubUrl: "https://github.com/jhamile4/saas-enterprise-erp",
    architecture: `
  [Next.js App Router - React 19 + Tailwind]
               │  fetch
               ▼
  [API Routes]  /api/inventory   /api/analytics/kpis
               │
               ▼
        [Prisma ORM]  ──►  [PostgreSQL - Supabase]
    `
  }
];
