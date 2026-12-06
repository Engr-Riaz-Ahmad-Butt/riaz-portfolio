import LogoJavascript from '/public/images/logos/icon-javascript.svg';
import LogoTypescript from '/public/images/logos/icon-typescript.svg';
import LogoReact from '/public/images/logos/icon-react.svg';
import LogoNextjs from '/public/images/logos/icon-nextjs.svg';
import LogoNodejs from '/public/images/logos/icon-nodejs.svg';
import LogoPostgresql from '/public/images/logos/icon-postgresql.svg';
import LogoExpress from '/public/images/logos/icon-express.svg';
import LogoExpressLight from '/public/images/logos/icon-express-light.svg';
import LogoSocket from '/public/images/logos/icon-socket.svg';
import LogoSocketLight from '/public/images/logos/icon-socket-light.svg';
import LogoMongoDB from '/public/images/logos/icon-mongodb.svg';
import LogoTailwindcss from '/public/images/logos/icon-tailwindcss.svg';
import LogoGit from '/public/images/logos/icon-git.svg';
import LogoDocker from '/public/images/logos/docker.png';

import LogoMexil from '/public/images/logos/mexil.png';
import LogoAbacus from '/public/images/logos/abacus.webp';
import LogoBytewise from '/public/images/logos/bytewise.png';
import LogoAawaz from '/public/images/logos/aawazWhiteLogo.png';

import ProjectDevsiom from '/public/images/devsiom.png';
import ProjectLogoMaker from '/public/images/logoMaker.png';
import ProjectAirCasita from '/public/images/airCasita.png';
import ProjectTalkingMe from '/public/images/talkingme.jpg';
import ProjectNyfClient from '/public/images/nyf.jpg';
import ProjectNyfAdmin from '/public/images/dashboard.png';
import ProjectAthadak from '/public/images/athadak.jpg';
import ProjectPayloada from '/public/images/payloada.png';
import ProjectLooprin from '/public/images/looprin.png';
import ProjectBravingGrief from '/public/images/braving-grief.png';
import ProjectClarno from '/public/images/clarno.png';
import ProjectEduvents from '/public/images/eduvents.png';
import ProjectBludeals from '/public/images/projects/bludeals.png';
import ProjectDynaris from '/public/images/projects/dynaris.png';
import ProjectCrosscheck from '/public/images/projects/crosscheck.png';
import ProjectLux from '/public/images/projects/lux.png';
import ProjectMiTaller from '/public/images/projects/mitaller.png';
import ProjectClearCC from '/public/images/projects/clear-cc.png';
import ProjectRescro from '/public/images/projects/rescro.png';
import ProjectTopNotepad from '/public/images/projects/topnotepad.png';
import ProjectSentry from '/public/images/projects/trysentry.png';
import ProjectStrategyShortcut from '/public/images/projects/strategy-shortcut.png';
import ProjectWeatherRouting from '/public/images/weather-routing.png';

import FrontendMastersCertificate from '/public/images/frontendMastersSystemDesign.jpg';
import NcriCertificate from '/public/images/NCRI.jpg';
import BytwiseCertificate from '/public/images/bytwiseExpletter.jpg';
import FreeCodeCampCertificate from '/public/images/freeCodeCamp.png';

import {
  CertificatesDetails,
  ExperienceDetails,
  ProjectDetails,
  TechDetails,
} from '@/lib/types';

import {
  EXTERNAL_LINKS,
  NAV_LINKS,
  SOCIAL_LINKS,
} from '@/lib/site-config';

export { EXTERNAL_LINKS, NAV_LINKS, SOCIAL_LINKS };

export const TECHNOLOGIES: TechDetails[] = [
  {
    label: 'TypeScript',
    logo: LogoTypescript,
    url: 'https://www.typescriptlang.org/',
    category: 'frontend',
  },
  {
    label: 'JavaScript',
    logo: LogoJavascript,
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    category: 'frontend',
  },
  {
    label: 'React',
    logo: LogoReact,
    url: 'https://react.dev/',
    category: 'frontend',
  },
  {
    label: 'Next.js',
    logo: LogoNextjs,
    url: 'https://nextjs.org/',
    category: 'frontend',
  },
  {
    label: 'Tailwind CSS',
    logo: LogoTailwindcss,
    url: 'https://tailwindcss.com/',
    category: 'frontend',
  },
  {
    label: 'Node.js',
    logo: LogoNodejs,
    url: 'https://nodejs.org/en',
    category: 'backend',
  },
  {
    label: 'Express.js',
    logo: LogoExpress,
    darkModeLogo: LogoExpressLight,
    url: 'https://expressjs.com/',
    category: 'backend',
  },
  {
    label: 'Socket.io',
    logo: LogoSocket,
    darkModeLogo: LogoSocketLight,
    url: 'https://socket.io/',
    category: 'backend',
  },
  {
    label: 'MongoDB',
    logo: LogoMongoDB,
    url: 'https://www.mongodb.com/',
    category: 'database',
  },
  {
    label: 'PostgreSQL',
    logo: LogoPostgresql,
    url: 'https://www.postgresql.org/',
    category: 'database',
  },
  {
    label: 'Git',
    logo: LogoGit,
    url: 'https://git-scm.com/',
    category: 'tools',
  },
  {
    label: 'Docker',
    logo: LogoDocker,
    url: 'https://www.docker.com/',
    category: 'tools',
  },
];

export const EXPERIENCES: ExperienceDetails[] = [
  {
    logo: LogoAawaz,
    url: 'https://www.aawaz.com.pk/',
    logoAlt: 'Aawaz AI',
    darkLogo: true,
    position: 'Full Stack Developer',
    startDate: new Date(2025, 10), // November (10)
    currentlyWorkHere: true,
    summary: [
      'Led the frontend rebuild of Clarno, an AI-powered startup validation platform, taking it from early prototype to production with Next.js, React, TypeScript and Zustand.',
      'Built LLM workflows with the Vercel AI SDK, OpenAI and Gemini: agent-style multi-step flows, structured outputs validated with Zod, and context management.',
      'Added multimodal input so founders can upload resumes and pitch decks for AI analysis.',
      'Designed and built an interactive opportunity-solution tree using React Flow and Dagre, plus multi-step validation workflows and analytics dashboards.',
      'Contributed to the Python/Django backend and set up product analytics with PostHog and GA4.',
    ],
  },
  {
    logo: LogoMexil,
    url: 'https://mexil.it/',
    logoAlt: 'Mexil Software Solutions',
    position: 'MERN Stack Developer',
    startDate: new Date(2024, 2), // March (2)
    endDate: new Date(2025, 9), // October (9)
    summary: [
      'Built a real-time omnichannel inbox that brings Facebook, Instagram, WhatsApp, SMS and email conversations into one agent interface.',
      'Integrated the Meta Graph API and Twilio, including phone verification flows over SMS and WhatsApp.',
      'Built an AI appointment-booking agent and other LLM features for client-facing use cases.',
      'Delivered real-time messaging with WebSockets and secure media handling with AWS S3, on Node.js, Express, MongoDB and SQL (Sequelize).',
      'Shipped the NYF Holidays client and admin dashboard, and improved API response times through query indexing and caching.',
    ],
  },
  {
    logo: LogoAbacus,
    url: 'https://abacus-global.com/',
    logoAlt: 'Abacus',
    position: 'NetSuite Developer',
    startDate: new Date(2024, 0), // January
    endDate: new Date(2024, 2), // March
    summary: [
      'Gathered and translated complex client business requirements into precise NetSuite ERP customizations, including custom records, fields, and approval routing workflows.',
      'Designed and developed pixel-perfect HTML/PDF report templates for financial statements, invoices, and operational business documents.',
      'Built and deployed SuiteScript automations to eliminate manual data entry and streamline multi-step approval processes across departments.',
      'Customized NetSuite modules — including CRM, purchasing, and inventory — to align platform behavior with client-specific operational workflows.',
      'Collaborated directly with stakeholders to validate requirements, test customizations in sandbox environments, and ensure delivery met business objectives.',
    ],
  },
  {
    logo: LogoBytewise,
    url: 'https://www.bytewiseltd.com/',
    logoAlt: 'Bytewise',
    position: 'MERN Stack Fellow',
    startDate: new Date(2023, 2), // March
    endDate: new Date(2023, 5), // June
    summary: [
      'Completed an intensive 3-month industry fellowship, building production-grade full-stack web applications using MongoDB, Express.js, React, and Node.js.',
      'Implemented RESTful APIs with JWT authentication, role-based access control, and secure route protection patterns.',
      'Developed responsive, component-driven frontends using React, applying state management patterns and reusable UI architecture.',
      'Followed real-world engineering workflows — agile sprints, code reviews, Git branching strategies, and CI/CD-assisted deployments.',
      'Received mentorship from senior engineers on software architecture, clean code principles, and production deployment best practices.',
    ],
  },
];

export const PROJECTS: ProjectDetails[] = [
  {
    name: 'Clarno',
    description:
      'AI-powered startup validation platform at Aawaz AI. I led the frontend rebuild and build the LLM workflows: multi-step agent flows, structured outputs, and resume/pitch-deck uploads for AI analysis.',
    url: 'https://clarno.ai',
    previewImage: ProjectClarno,
    technologies: ['Next.js', 'TypeScript', 'Vercel AI SDK', 'OpenAI', 'Gemini', 'Zod'],
    featured: true,
    role: 'Full Stack Developer (Aawaz AI)',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'AI product used by founders to test ideas, from prototype to production frontend and LLM layer.',
  },
  {
    name: 'Weather-Aware Truck Routing',
    description:
      'Plans up to three truck routes, checks the forecast at the time the truck reaches each checkpoint, scores wind, rain and snow risk by load weight, and recommends the safest route on a live map with a 48-hour heatmap.',
    url: 'https://weather-truck-routing-485e.onrender.com/?from=Chicago,%20IL&to=Denver,%20CO&load=45000&every=25&sim=winter_storm&auto=1',
    previewImage: ProjectWeatherRouting,
    technologies: ['React', 'TypeScript', 'MapLibre', 'Django', 'Docker'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Live demo with 197 backend tests, provider fallbacks for geocoding and weather, deployed on Render.',
  },
  {
    name: 'Talking Me',
    description:
      'AI career coach that analyzes resumes, audio and video introductions with the Gemini API, then gives personalised feedback, practice sessions and skill-building resources.',
    url: 'https://talkingme.wtbyte.com/',
    previewImage: ProjectTalkingMe,
    technologies: ['React', 'Node.js', 'MongoDB', 'Gemini API', 'Multimodal AI'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome: 'Personalized feedback on resumes and video intros in a production web product.',
    caseStudySlug: 'talking-me',
  },
  {
    name: 'Eduvents',
    description:
      'UK platform for education events: teachers search CPD training, webinars, conferences and award shows by phase (primary to higher ed), and organisers list and promote their own events.',
    url: 'https://eduvents.co.uk',
    previewImage: ProjectEduvents,
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'AWS'],
    featured: true,
    role: 'Freelance Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Education events marketplace: search by phase, featured listings, organiser submissions and accounts.',
  },
  {
    name: 'BluDeals AI',
    description:
      'AI chat assistant that helps people in South Africa find the right cellphone contract and plan their finances through a guided conversation.',
    url: 'https://bludeals.ai/',
    previewImage: ProjectBludeals,
    technologies: ['Next.js', 'LLM', 'Chat UI'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Conversational AI that turns budget questions into matched cellphone deals.',
  },
  {
    name: 'Dynaris',
    description:
      'Website for a custom software and AI engineering studio offering voice agents, workflow automation and CRM integrations.',
    url: 'https://www.dynaris.ai/',
    previewImage: ProjectDynaris,
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Marketing site and lead capture for an AI engineering studio.',
  },
  {
    name: 'Crosscheck',
    description:
      'Free Chrome extension for visual bug reporting: one-click screenshots, screen recordings, console logs and network capture, with Jira and ClickUp integration.',
    url: 'https://www.crosscheck.cloud/',
    previewImage: ProjectCrosscheck,
    technologies: ['React', 'Chrome Extension', 'Node.js'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Bug reports with recording, console and network data in one click; 1,000+ developers.',
  },
  {
    name: 'Lux',
    description:
      'Home-services marketplace for Mexico City: book vetted providers for cleaning, handyman work, laundry and dog walking with transparent pricing.',
    url: 'https://lux-web-theta.vercel.app/',
    previewImage: ProjectLux,
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Instant booking of local service providers with location-based discovery.',
  },
  {
    name: 'Mi Taller',
    description:
      'All-in-one automotive platform: find trusted garages, buy and sell vehicles, compare insurance and track car maintenance.',
    url: 'https://mitaller.co/',
    previewImage: ProjectMiTaller,
    technologies: ['Next.js', 'React', 'Node.js'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Garages, vehicle listings and insurance comparison in one product.',
  },
  {
    name: 'Clear Chronic Care',
    description:
      'Healthcare platform for Chronic Care Management and Remote Physiologic Monitoring for Medicare patients, with Perfect Care as a companion product.',
    url: 'https://www.clear-cc.com/',
    previewImage: ProjectClearCC,
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'CCM + RPM service site with demo scheduling and provider sign-in.',
  },
  {
    name: 'Rescro',
    description:
      'Role-based manufacturing management system where each department signs in to its own dashboard.',
    url: 'https://www.rescroportal.com/dashboard',
    previewImage: ProjectRescro,
    technologies: ['React', 'Node.js', 'Role-based access'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Department dashboards with role-based access for a manufacturer.',
  },
  {
    name: 'TopNotepad',
    description:
      'Quotation, e-invoicing and accounting software for small businesses.',
    url: 'https://topnotepad.com/',
    previewImage: ProjectTopNotepad,
    technologies: ['React', 'Node.js', 'SaaS'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Quotations, invoices and accounting in one simple SaaS.',
  },
  {
    name: 'Sentry',
    description:
      'Tool that stops sensitive data from leaking into AI chat tools before it is shared.',
    url: 'https://trysentry.io/',
    previewImage: ProjectSentry,
    technologies: ['Next.js', 'AI', 'Tailwind CSS'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Interactive demo that flags confidential data before it reaches an AI tool.',
  },
  {
    name: 'Strategy Shortcut',
    description:
      'AI-powered strategy assistant with magic-link sign-in.',
    url: 'https://strategy-shortcut-omega.vercel.app/',
    previewImage: ProjectStrategyShortcut,
    technologies: ['Next.js', 'LLM', 'Auth'],
    featured: true,
    role: 'Freelance Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'AI assistant for business strategy questions.',
  },
  {
    name: 'Payloada',
    description:
      'A modern JSON workspace for developers — format, validate, decode JWTs, compare payloads, and generate TypeScript/Zod outputs in a privacy-first local tool.',
    url: 'https://payloada.vercel.app/',
    previewImage: ProjectPayloada,
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Frontend',
    status: 'completed',
    outcome:
      'Fast local-only JSON tooling with formatter, JWT decoder, diff, and schema generators.',
  },
  {
    name: 'Looprin',
    description:
      'Lifestyle social platform that combines content sharing, creator discovery, and an integrated marketplace for shopping and selling — Connect. Create. Commerce.',
    url: 'https://looprin.com/',
    previewImage: ProjectLooprin,
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome:
      'Social + commerce product with feeds, creator profiles, messaging, and in-app marketplace.',
  },
  {
    name: 'NYF Holidays Client',
    description:
      'Travel booking client for instant bookings, holiday packages, and corporate event planning.',
    url: 'https://nyf-client-60ad3ed6f108.herokuapp.com/',
    previewImage: ProjectNyfClient,
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome: 'Public-facing booking experience paired with the NYF admin system.',
    archive: true, // Heroku demo is offline; the NYF admin dashboard stays listed.
  },
  {
    name: 'Braving Grief',
    description:
      'Book marketing site for Braving Grief — an Islamic guide to loss and healing by Tasneem Rahman, with author story, resources, newsletter, and purchase links.',
    url: 'https://www.bravinggrief.com/',
    previewImage: ProjectBravingGrief,
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    role: 'Frontend Developer',
    category: 'Frontend',
    status: 'completed',
    outcome:
      'Elegant book landing experience with guides, newsletter signup, and multi-store buy flows.',
  },
  {
    name: 'AirCasita',
    description:
      'Next.js accommodation marketplace for listing, discovering, and booking stays with a responsive product experience.',
    url: 'https://aircasita-main.vercel.app/',
    previewImage: ProjectAirCasita,
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Redux Toolkit'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome: 'End-to-end listing and booking flows with form validation and motion polish.',
    caseStudySlug: 'aircasita',
  },
  {
    name: 'NYF Holidays Admin',
    description:
      'Admin dashboard for managing holidays packages, bookings, customers, and operational reports.',
    url: 'https://nyf-admin-staging-4.vercel.app/dashboard',
    previewImage: ProjectNyfAdmin,
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    featured: true,
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome: 'Operations team can manage packages and bookings from one dashboard (staging demo).',
    caseStudySlug: 'nyf-admin',
  },
  {
    name: 'Athadak',
    description:
      'Product web platform focused on engagement and smooth multi-page navigation.',
    url: 'https://athadak.com/home/',
    previewImage: ProjectAthadak,
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    role: 'Full Stack Developer',
    category: 'Full-stack',
    status: 'completed',
    outcome: 'Multi-page product experience with responsive UI and API-backed flows.',
  },
  {
    name: 'SWOD Organization',
    description:
      'Organization website presenting programs, initiatives, and public-facing information.',
    url: 'https://swod.netlify.app/',
    technologies: ['React', 'JavaScript', 'Netlify'],
    role: 'Frontend Developer',
    category: 'Frontend',
    status: 'completed',
    outcome: 'Clean marketing site deployed on Netlify with fast static delivery.',
    archive: true,
  },
  {
    name: 'The Rodriguez Co.',
    description:
      'Business website for a construction company with service pages and contact flows.',
    url: 'https://therodriguezco.netlify.app/',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    status: 'completed',
    outcome: 'Professional service showcase with responsive layout and lead capture.',
    archive: true,
  },
  {
    name: 'NFTS',
    description:
      'NFT marketplace-style web experience for browsing and exploring digital assets.',
    url: 'https://nftsweb.netlify.app/',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    status: 'completed',
    outcome: 'Interactive gallery UI with card-based browsing patterns.',
    archive: true,
  },
  {
    name: 'Devsiom Technology',
    description:
      'Marketing site for a software house showcasing services and consulting offerings.',
    url: 'https://devsiomtechnologies.com/',
    previewImage: ProjectDevsiom,
    technologies: ['React', 'Redux Toolkit', 'Material UI'],
    role: 'Frontend Developer',
    category: 'Frontend',
    status: 'completed',
    outcome: 'Service-led marketing site for a software consultancy.',
    archive: true,
  },
  {
    name: 'Logo Maker',
    description:
      'App for browsing logo styles and generating custom logo concepts from brand inputs.',
    url: 'https://logomakerss.netlify.app/',
    previewImage: ProjectLogoMaker,
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    status: 'completed',
    outcome: 'Logo exploration tool with style presets and brand input workflow.',
    archive: true,
  },
];

export const CERTIFICATES: CertificatesDetails[] = [
  {
    title:
      'Front-End System Design course covering architecture patterns and scalable UI systems.',
    CertificateName: 'Front-End System Design',
    issuer: 'Frontend Masters (Master.dev)',
    year: '2026',
    credentialId: 'bf37a76b71-gkuyfreSHY',
    image: FrontendMastersCertificate,
    url: 'https://static.frontendmasters.com/ud/c/bf37a76b71/gkuyfreSHY/frontend-system-design.pdf',
  },
  {
    image: NcriCertificate,
    title: 'Internship completion covering ASP.NET Core and C# fundamentals.',
    CertificateName: 'NCRI Internship',
    issuer: 'NCRI',
    year: '2023',
    url: '/images/NCRI.jpg',
  },
  {
    image: BytwiseCertificate,
    title: '3-month MERN Stack Fellowship completion letter.',
    CertificateName: 'MERN Stack Fellowship',
    issuer: 'Bytewise',
    year: '2023',
    url: '/images/bytwiseExpletter.jpg',
  },
  {
    image: FreeCodeCampCertificate,
    title: 'Responsive Web Design certification covering HTML and CSS layouts.',
    CertificateName: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2022',
    url: '/images/freeCodeCamp.png',
  },
];

export const EMPLOYER_LOGOS = [
  { src: LogoAawaz, alt: 'Aawaz AI', darkBg: true },
  { src: LogoMexil, alt: 'Mexil' },
  { src: LogoBytewise, alt: 'Bytewise' },
];
