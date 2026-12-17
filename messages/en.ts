// Inline markup in bullet strings: **bold** and `code` (rendered by src/components/RichText).
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  fullname: 'Yershat Khabdrashit',
  download_cv: 'Download CV',
  visit_site: 'Visit site',

  CV: {
    view: 'View CV',
    title: 'Yershat Khabdrashit · CV',
    download: 'Download PDF',
    open: 'Open in new tab',
    close: 'Close',
    fallback: "Your browser can't show the PDF here. Open it in a new tab or download it.",
  },

  nav: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact',
  },

  Profile: {
    position: 'Full-stack & Mobile Developer',
    location: 'Astana, Kazakhstan',
    relocation: 'Not relocating · open to business trips',
    status: 'Open to new opportunities',
    experience_label: 'Experience',
    experience_value: '3 yrs 8 mos',
    format_label: 'Work format',
    format_value: 'Remote · Hybrid · On-site',
    employment_label: 'Employment',
    employment_value: 'Full-time · Part-time · Project work',
    contacts: 'Contacts',
    languages: 'Languages',
    lang_kz: 'Kazakh',
    lang_kz_level: 'Native',
    lang_ru: 'Russian',
    lang_ru_level: 'C2 · Fluent',
    lang_en: 'English',
    lang_en_level: 'C1 · Advanced',
  },

  About: {
    eyebrow: 'About me',
    title: 'I build products end to end: APIs, web and mobile.',
    text: 'Full-stack and mobile developer with 3+ years of commercial experience. I design NestJS backends on PostgreSQL, Redis and Elasticsearch, and build web and mobile clients with Next.js and React Native, from architecture and CI/CD to store release.',
    h1_title: 'Backend architecture',
    h1_text: 'NestJS services from scratch: database design, query optimization, caching, search and payments.',
    h2_title: 'Web & mobile',
    h2_text: 'Next.js with SSR/ISR (40% faster FCP), React Native apps with push notifications, deep links and maps.',
    h3_title: 'Team lead',
    h3_text: 'Led a frontend team, ran code reviews and kept one code standard across the project.',
  },

  Skills: {
    eyebrow: 'Toolkit',
    title: 'Skills',
    advanced: 'Advanced',
    intermediate: 'Middle',
    basic: 'Basic',
    also: 'Also used in projects',
  },

  UI: {
    show_more: 'Show {count} more',
    show_less: 'Show less',
    career: 'Career',
    stack: 'Stack',
    other_projects: 'Other projects (frontend)',
  },

  Experience: {
    title: 'Work experience',
    subtitle: '3 years 8 months of commercial development: backend, web and mobile.',
    roles: {
      jaiyq: {
        title: 'Full-stack & Mobile Developer',
        company: 'JaiyqDev',
        location: 'Astana',
        date: 'Nov 2023 – Oct 2026',
        duration: '3 yrs',
      },
      digix: {
        title: 'React Developer',
        company: 'DigiX',
        location: 'Astana',
        date: 'Nov 2022 – Jun 2023',
        duration: '8 mos',
      },
    },
    projects: {
      twoclicks: {
        title: '2Clicks',
        role: 'Lead Full-stack Developer (Backend: Node.js / NestJS)',
        groups: [
          {
            title: 'Backend',
            items: [
              'Designed the NestJS backend architecture from scratch: modular structure, DTO validation (class-validator), unified error handling and Swagger API docs.',
              'Designed the PostgreSQL schema: relations, integrity constraints and TypeORM migrations.',
              'Optimized slow queries with `EXPLAIN ANALYZE`: added composite and partial indexes, removed N+1 queries in TypeORM (QueryBuilder, explicit joins).',
              'Moved pagination of large lists from OFFSET to keyset (cursor) pagination for stable response times on deep pages.',
              'Used PostgreSQL transactions for orders and payments to rule out race conditions and inconsistent data.',
              'Added Redis caching (cache-aside, TTL, invalidation on change) to take load off the database on frequent requests.',
              'Set up Redis-based rate limiting for public and auth endpoints.',
              'Built product search on Elasticsearch / OpenSearch: mappings, Russian and English analyzers, fuzzy search, filters and facets, with index sync from PostgreSQL.',
              'Implemented JWT authentication (access/refresh) and OAuth sign-in (Google, Apple, Facebook).',
              'Set up image upload and storage in Cloudflare R2.',
              'Integrated Paystack for cross-border payments (webhooks, status checks) and the Meta Ads Manager API.',
              'Deployed self-hosted MapLibre maps instead of paid services to cut third-party API costs.',
            ],
          },
          {
            title: 'Architecture',
            items: [
              'Designed the architecture of the cross-platform ecosystem (Web, iOS, Android, API): modular structure, CI/CD and release process.',
            ],
          },
          {
            title: 'Web / Mobile',
            items: [
              'Led the SPA migration to Next.js (SSR/ISR): FCP improved by 40%, pages load in under a second.',
              'Built push notifications (Firebase FCM + Notifee) with deep links into the active order; fixed image quality on Android by rewriting the native Java layer of `react-native-fast-image`.',
            ],
          },
        ],
      },
      supcrm: {
        title: 'SUP-board Rental CRM',
        role: 'Team Lead / Full-stack Developer',
        groups: [
          {
            items: [
              'Built the CRM backend on NestJS: rentals and bookings, user roles, REST API for the admin and customer panels.',
              'Set up Redis caching for frequent requests and catalog search on Elasticsearch.',
              'Led the frontend team, ran code reviews and kept one code standard.',
              'Built the admin and customer panels with React + Material UI.',
            ],
          },
        ],
      },
      refreshly: {
        title: 'ReFreshly',
        role: 'Lead Full-stack Developer',
        groups: [
          {
            items: [
              'Built a REST API on NestJS + TypeORM for a food delivery service.',
              'Implemented restaurant search on Elasticsearch with filtering and sorting.',
              'Implemented real-time order status tracking over WebSocket (Socket.io).',
              'Set up Redis caching and authorization via JWT and third-party providers.',
              'Moved key business settings (such as the service fee) into configuration, so they change without a release.',
              'Designed multilingual content storage in the database, with the language chosen on the client.',
              'Led the Android app to release on Google Play and covered the key flows with Detox E2E tests.',
            ],
          },
        ],
      },
      meetmaps: {
        title: 'MeetMaps',
        role: 'Full-stack Developer',
        period: 'Sep 2026 – present',
        description: 'A map-based social app for meetups and events.',
        groups: [
          {
            title: 'Backend',
            items: [
              'Built a face verification service in Python (FastAPI, OpenCV YuNet and SFace, FairFace age model): matches the profile photo with a selfie video and estimates the age group; packaged in Docker with health and readiness probes, tested with pytest.',
              'Restricted access to the verification service so only the auth service can call it.',
              'Added face, liveness and age checks to the auth service (Java 21, Spring Boot 3): a verification endpoint, per-user rate limiting before the request body is read, and matching of new avatars against the reference video.',
              'Implemented envelope encryption for moderation files (face video, selfie, ID photo): each file is encrypted with its own AES-256 key before upload to S3, and the key is stored encrypted with a master key.',
              'Built moderation endpoints in the auth and main services for reviewing verification requests, including an inter-service client and integration tests.',
              'Added push notifications about verification results to the notification service (Go, Kafka, SQL migrations), with email fallback and retry hints.',
              'Deployed face recognition, moderation and live verification to Kubernetes via GitOps, including secrets and a shared S3 bucket for profile photos.',
              'Set up Redis caching, Elasticsearch search and Keycloak authentication.',
            ],
          },
          {
            title: 'Mobile / Maps',
            items: [
              'Built mobile app features in React Native (Expo, TypeScript): face verification with a liveness check during onboarding, limits for unverified users, 1-on-1 dates and 2-on-2 meetups, invitations and open meetups, a meetup feed and real-time location sharing.',
              'Implemented map features on MapLibre: saved place filters, radar search with an animated map layer, Live mode, creating a meetup anywhere on the map and a gesture-driven main button for switching modes.',
            ],
          },
        ],
      },
      digix: {
        groups: [
          {
            items: [
              '**Business process automation:** Led development of a modular process automation platform on React 17/18, replacing slow manual workflows with interactive web apps.',
              '**Dynamic form engine:** Built dynamic form engines with `React Hook Form` and `Yup` for HR multi-step approval workflows: offboarding, leave management and business trips.',
              '**Risk & audit dashboards:** Developed risk dashboards with `AG Grid Enterprise` and `Recharts` for risk matrix grids, audit logs and monitoring data.',
              '**State management & data flow:** Optimized state management with `Zustand` and `TanStack Query` across micro-frontends, reducing HTTP request boilerplate by 25%.',
              '**RESTful API & multipart data:** Configured Axios interceptors to handle FormData uploads for expense receipts and compliance documents.',
              '**Component library & accessibility:** Built reusable UI libraries with `Tailwind CSS` and `Material UI`, following design tokens and keyboard-navigation accessibility standards.',
            ],
          },
        ],
      },
    },
    other: {
      stock: 'React platform with MetaMask wallet integration, connected to a C# backend.',
      qrlytics: 'Next.js builder for dynamic QR codes, an analytics dashboard and subscriptions with multi-currency payments.',
      lidertelecom: 'Moved a telecom app from class components to hooks, with MobX state and store releases.',
      platrum: 'Adapted a Mattermost white-label mobile app to enterprise requirements, with native Swift and Kotlin layers.',
      capsula: 'Booking engine, specialist catalog, chat push notifications and maps in React Native.',
    },
  },

  Education: {
    eyebrow: 'Education',
    title: 'Education',
    university: 'Astana IT University (AITU)',
    degree: "Bachelor's degree, Cybersecurity",
    years: '2024',
    gpa: 'GPA 3.5 / 4.0',
    location: 'Astana, Kazakhstan',
  },

  Contact: {
    eyebrow: 'Contact',
    title: "Let's build something together",
    text: 'Open to full-time, part-time and project work: remote, hybrid or on-site. Email is the fastest way to reach me.',
    email: 'Send an email',
    telegram: 'Message on Telegram',
  },

  Footer: {
    built: 'Built with Next.js and Tailwind CSS',
  },
};
