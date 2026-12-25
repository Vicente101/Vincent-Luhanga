// All of the site's copy and contact details. Edit text here; the components only lay it out.
// In headings, *asterisks* mark the words shown in the accent colour.
import { assetUrl } from '../lib/paths';

export const SITE_URL = 'https://vincent-luhanga.netlify.app';

const defaultConfig = {
    cvUrl: assetUrl('Vincent-Luhanga-CV.pdf'),
    assets: {
        cover: assetUrl('cover.jpg'),
        image: assetUrl('image.jpg'),
        professional: assetUrl('professional.jpg'),
        profile: assetUrl('profile-2024-01-09-195208.jpg'),
    },
};

// A page that embeds the build can override these with window.portfolioConfig.
const externalConfig = (typeof window !== 'undefined' && window.portfolioConfig) || {};
export const config = {
    ...defaultConfig,
    ...externalConfig,
    assets: {
        ...defaultConfig.assets,
        ...(externalConfig.assets || {}),
    },
};

export const person = {
    name: 'Vincent Luhanga',
    firstName: 'Vincent',
    lastName: 'Luhanga',
    role: 'Software Engineer',
    email: 'vluhanga64@gmail.com',
    tagline: 'Software Engineer · Full-stack, data and AI-assisted development.',
};

export const nav = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/experience', label: 'Experience' },
    { to: '/contact', label: 'Contact' },
];

export const whatsappContact = {
    label: '+260 768 891 429',
    href: 'https://wa.me/260768891429?text=Hello%20Vincent%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20contact%20you.',
};

export const contactPhones = [
    { label: '+260 963 659 222', href: 'tel:+260963659222' },
    { label: '+260 955 334 043', href: 'tel:+260955334043' },
];

export const profileLinks = {
    github: 'https://github.com/vicente101',
    githubLabel: 'github.com/vicente101',
    linkedin: 'https://www.linkedin.com/in/vincent-luhanga-782256240/',
    linkedinLabel: 'LinkedIn profile',
};

/* ------------------------------------------------------------------------------------ Home */

export const hero = {
    label: ['Vincent Luhanga', 'Software Engineer'],
    title: 'I build and ship reliable software *from requirements through release.*',
    summary:
        'Full-stack engineer focused on clean architecture, maintainable code, and practical solutions that hold up in real use. I work across web and application development, backend, data, AI-assisted development, and testing to deliver software that is clear, dependable, and easy for the next engineer to build on.',
    proof: [
        { label: 'Currently at', value: 'WebDev Technologies Limited' },
        { label: 'Core stack', value: 'Laravel · React · TypeScript · SQL · Claude Code' },
        { label: 'Qualification', value: 'Bachelor of Software Engineering (with Distinction)' },
    ],
};

export const howIWork = {
    label: 'How I Work',
    title: 'Engineering habits that keep software *dependable* long after launch.',
    body: 'I own features from requirements to production: I structure code for maintainability, test and debug until it performs to specification, and collaborate closely with my team in an agile workflow.',
    steps: [
        {
            value: 'Analyse',
            label: 'Requirements & Gaps',
            copy: 'I start from user needs and the limits of existing systems, and turn them into clear, testable requirements.',
        },
        {
            value: 'Design',
            label: 'Systems & Data',
            copy: 'I plan data models, application structure and interfaces up front so systems stay maintainable as they grow.',
        },
        {
            value: 'Build & Test',
            label: 'Quality to Specification',
            copy: 'I write code to defined requirements, then test and debug it until it performs as specified in real use.',
        },
        {
            value: 'Support',
            label: 'Maintain & Improve',
            copy: 'I maintain production systems, diagnose and fix defects, and refine features based on how they are used.',
        },
    ],
};

/* -------------------------------------------------------------------------------- Projects */

const cardImages = {
    student: assetUrl('card-bg/student-system.svg'),
    booking: assetUrl('card-bg/venue-booking.svg'),
    visualizer: assetUrl('card-bg/data-visualizer.svg'),
    smartgrow: assetUrl('card-bg/smartgrow.svg'),
};

/**
 * Logos lit up on the page (components/ui/BrandStage.jsx): `width` is the logo's share of its
 * frame, `accents` the brand colours of the glows. `logoDark` replaces a dark logo at night.
 */
const brands = {
    webdev: { logo: assetUrl('logos/webdev-technologies.svg'), width: '54%', accents: ['#38b4fc', '#1f5fd1'] },
    wiphan: {
        logo: assetUrl('logos/wiphan.webp'),
        width: '36%',
        accents: ['#d50700', '#21b3e8'],
        shadow: true,
        // The placement worked on Docufree's document workflows, so its mark sits under Wiphan's.
        partner: { name: 'Docufree', label: 'Workflows for', logo: assetUrl('logos/docufree.svg'), logoDark: assetUrl('logos/docufree-on-dark.svg'), width: '24%' },
    },
    // Public-domain wordmark from Wikipedia (File:PEP_South_Africa_Logo.svg).
    pep: { logo: assetUrl('logos/pep-stores.svg'), width: '34%', accents: ['#1180fa', '#ffda00'] },
    zut: { logo: assetUrl('logos/zambia-university-college-of-technology.webp'), width: '42%', accents: ['#2b86ea', '#e07b2e'] },
    peza: { logo: assetUrl('logos/peza-venue.webp'), width: '33%', accents: ['#1e63c6', '#e5201f'] },
    digicard: { logo: assetUrl('logos/digicard.svg'), logoDark: assetUrl('logos/digicard-on-dark.svg'), width: '50%', accents: ['#4fdea8', '#16785a'] },
    fleetLink: { logo: assetUrl('logos/fleet-link.svg'), width: '24%', accents: ['#f97316', '#1b9a67'] },
    zedVehicles: { logo: assetUrl('logos/zedvehicles.svg'), width: '20%', accents: ['#cdfa52', '#3f8f2f'], shadow: true },
    scaleLink: { logo: assetUrl('logos/scalelink.webp'), width: '22%', accents: ['#2ec5d3', '#3a86f0'] },
    tradeIndicator: { logo: assetUrl('logos/trade-market-indicator.svg'), width: '20%', accents: ['#ff4f00', '#ffb547'], shadow: true },
};

/** Employers and institutions, each with its own logo. */
const orgs = {
    webdev: { name: 'WebDev Technologies Limited', brand: brands.webdev },
    wiphan: { name: 'Wiphan Care Ministries', brand: brands.wiphan },
    zut: { name: 'Zambia University College of Technology', brand: brands.zut },
    pep: { name: 'Pep Stores Zambia', brand: brands.pep },
};

/** Screen recordings of the live products: a silent loop and the frame shown before it plays. */
const video = (name) => ({ src: assetUrl(`videos/${name}.mp4`), poster: assetUrl(`videos/${name}.jpg`) });

export const projectsIntro = {
    label: 'Case Studies',
    title: 'Software engineered around *real problems.*',
    body: 'Marketplace platforms, developer tooling, data-driven applications and records management, each taken from problem definition through architecture, implementation and delivery.',
};

export const projects = [
    {
        id: 'peza-venue',
        title: 'Peza Venue',
        signal: 'Marketplace Platform',
        problem: 'Booking an event venue means chasing scattered listings and slow back-and-forth with providers, while venue owners lack a simple way to manage their own listings and incoming requests.',
        result: 'A two-sided marketplace where clients discover and compare event spaces and submit booking requests, while venue providers manage listings, scheduling and availability.',
        detail: 'Lead developer at WebDev Technologies Limited. Laravel and Supabase backend with a React, Vite and Tailwind CSS front end, covering listings, reservations, scheduling and availability.',
        tags: ['Laravel', 'React', 'Supabase', 'Tailwind CSS'],
        status: 'In active development at WebDev Technologies',
        video: video('peza-venue'),
        brand: brands.peza,
        image: cardImages.booking,
    },
    {
        id: 'database-visualizer',
        title: 'Database Visualizer',
        signal: 'Developer Tooling',
        problem: 'Understanding an unfamiliar database means reading raw schema definitions table by table, which hides relationships and slows down debugging and onboarding.',
        result: 'An interactive schema explorer that renders tables and their relationships visually, so developers can understand a database structure at a glance.',
        detail: 'React and TypeScript application built with Vite, with a typed SQL DDL parser that turns table definitions into an interactive schema canvas, plus layout, export and browser-storage services.',
        tags: ['React', 'TypeScript', 'Vite', 'Open Source'],
        liveUrl: 'https://vicente101.github.io/Database-Schema-Visualizer/',
        repoUrl: 'https://github.com/vicente101/Database-Schema-Visualizer',
        video: video('database-visualizer'),
        image: cardImages.visualizer,
    },
    {
        id: 'munda',
        title: 'Munda',
        signal: 'AgriTech',
        problem: 'Growers often decide what and when to plant without location-specific weather data, and generic advice rarely explains why a crop suits their conditions.',
        result: 'A crop intelligence application that combines location-aware weather data with explainable crop recommendations growers can act on.',
        detail: 'React and Vite front end integrating Open-Meteo forecast and historical climate data, with the recommendation and weather logic covered by unit tests using the Node.js test runner.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'Open-Meteo API'],
        liveUrl: 'https://vicente101.github.io/Smartgrow/',
        repoUrl: 'https://github.com/vicente101/Smartgrow',
        video: video('munda'),
        image: cardImages.smartgrow,
    },
    {
        id: 'student-information-system',
        title: 'Student Information System',
        signal: 'Records Management',
        problem: 'Student records and results spread across spreadsheets and paperwork make data entry error-prone, reviews slow, and access hard to control by role.',
        result: 'A centralised system for student records, academic results and administrative dashboards, with validated data entry, role-based access and responsive views.',
        detail: 'Laravel and MySQL application with server-rendered views styled in Tailwind CSS, implementing validation, role-based access control and efficient record review workflows.',
        tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
        repoUrl: 'https://github.com/vicente101/GradingSystem',
        video: video('student-information-system'),
        image: cardImages.student,
    },
];

export const moreProjectsIntro = {
    label: 'More Projects',
    title: 'Private and company work, *beyond the case studies.*',
    body: 'Products built in private repositories or for WebDev Technologies. Their source code is not public.',
};

/** Projects whose code is private or belongs to the company: no source or live links. */
export const moreProjects = [
    {
        id: 'webdev-website',
        title: 'WebDev Technologies Website',
        signal: 'Company Website',
        summary: 'The marketing website for WebDev Technologies Limited, with a small PHP backend for the contact form that validates every field, limits messages per visitor and filters bots.',
        tags: ['React', 'Tailwind CSS', 'Motion', 'Vite', 'PHP'],
        access: 'Company project',
        video: video('webdev-website'),
        brand: brands.webdev,
    },
    {
        id: 'digicard',
        title: 'DigiCard',
        signal: 'Invitations & Ticketing',
        summary: 'Invitations and tickets from design to door: organisers design cards and send them by email and SMS, sell seated or general tickets paid by mobile money or card, and check guests in by scanning QR codes.',
        tags: ['Laravel', 'React', 'Vite', 'Tailwind CSS'],
        access: 'Private repository',
        video: video('digicard'),
        brand: brands.digicard,
    },
    {
        id: 'zedvehicles',
        title: 'ZedVehicles',
        signal: 'Vehicle Marketplace',
        summary: 'A Zambia-first, multi-country vehicle marketplace for independent inspections, seller memberships and automotive services.',
        tags: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
        access: 'Company project',
        status: 'In active development at WebDev Technologies',
        brand: brands.zedVehicles,
    },
    {
        id: 'fleet-link',
        title: 'Fleet Link',
        signal: 'Fleet Operations',
        summary: 'A fleet operations platform with role-based workspaces for administrators, support staff and drivers, covering vehicle and driver records, maintenance and compliance schedules with due-date alerts, and Excel, CSV and PDF reports.',
        tags: ['Laravel', 'React', 'TypeScript', 'MySQL', 'Cloudflare R2'],
        access: 'Private repository',
        brand: brands.fleetLink,
    },
    {
        id: 'scalelink',
        title: 'ScaleLink',
        signal: 'Desktop Software',
        summary: 'A Windows app that loads a shop\'s products onto a DIGI SM-500 label scale over Ethernet, with Excel and CSV import, send-and-verify, a practice scale for training and protocol tests checked against real captures, plus a Flutter phone app that sends products through the PC.',
        tags: ['C#', '.NET', 'WPF', 'Flutter'],
        access: 'Private repository',
        brand: brands.scaleLink,
    },
    {
        id: 'trade-market-indicator',
        title: 'Trade Market Indicator',
        signal: 'Machine Learning',
        summary: 'A read-only gold market indicator: it reads MetaTrader 5 price data, LightGBM models for each timeframe flag likely large moves, and a FastAPI dashboard and desktop alerts show the signals, with model health and drift checks.',
        tags: ['Python', 'LightGBM', 'FastAPI', 'pandas'],
        access: 'Private repository',
        brand: brands.tradeIndicator,
    },
];

// The Projects page wheel places these itself (StackConstellation), so order here is ring order.
export const technologyStack = [
    { id: 'javascript', label: 'JavaScript', color: '#f7df1e', kind: 'Language' },
    { id: 'typescript', label: 'TypeScript', color: '#5aa7e8', kind: 'Language' },
    { id: 'react', label: 'React', color: '#61dafb', kind: 'UI library' },
    { id: 'java', label: 'Java', color: '#5b9bd5', kind: 'Language' },
    { id: 'laravel', label: 'Laravel', color: '#ff6b68', kind: 'Framework' },
    { id: 'php', label: 'PHP', color: '#a7a9dc', kind: 'Language' },
    { id: 'git', label: 'Git', color: '#f97352', kind: 'Version control' },
    { id: 'tailwind', label: 'Tailwind CSS', color: '#38bdf8', kind: 'CSS framework' },
    { id: 'css', label: 'CSS3', color: '#57a9e9', kind: 'Styling' },
    { id: 'html', label: 'HTML5', color: '#ff7849', kind: 'Markup' },
    { id: 'api', label: 'REST APIs', color: '#c8ddef', kind: 'API design' },
    { id: 'codex', label: 'Codex', color: '#10a37f', kind: 'AI assistant' },
    { id: 'copilot', label: 'Copilot', color: '#c084fc', kind: 'AI assistant' },
    { id: 'claude', label: 'Claude Code', color: '#d97757', kind: 'AI assistant' },
    { id: 'supabase', label: 'Supabase', color: '#4ade80', kind: 'Database' },
    { id: 'mysql', label: 'MySQL', color: '#67c5e8', kind: 'Database' },
    { id: 'aws', label: 'AWS', color: '#ff9900', kind: 'Cloud platform' },
    { id: 'sqlite', label: 'SQLite', color: '#8fb8ff', kind: 'Database' },
    { id: 'aiven', label: 'Aiven', color: '#ff6f61', kind: 'Managed databases' },
    { id: 'netlify', label: 'Netlify', color: '#32d6d2', kind: 'Web hosting' },
    { id: 'cloudflare', label: 'Cloudflare', color: '#fbad41', kind: 'CDN & DNS' },
    { id: 'render', label: 'Render', color: '#e6e8ee', kind: 'Cloud hosting' },
];

export const skillsIntro = {
    label: 'Core Skills',
    title: 'Technologies and practices behind the *work.*',
};

export const skillGroups = [
    { title: 'Languages', items: ['JavaScript', 'TypeScript', 'PHP', 'Java', 'SQL', 'HTML5', 'CSS3'] },
    { title: 'Frameworks & Libraries', items: ['React', 'Laravel', 'Tailwind CSS'] },
    { title: 'Data & Cloud', items: ['MySQL', 'SQLite', 'Supabase', 'Aiven', 'AWS', 'Netlify', 'Render', 'Cloudflare'] },
    { title: 'Tools', items: ['Git', 'GitHub', 'Vite', 'Claude Code', 'OpenAI Codex', 'GitHub Copilot'] },
    { title: 'Engineering Practices', items: ['Requirements Analysis', 'System Design', 'Database Design', 'REST APIs', 'Testing & Debugging', 'Maintenance & Support', 'Agile Delivery', 'Prompt Engineering', 'UI/UX Design'] },
];

/* ------------------------------------------------------------------------------ Experience */

export const experienceIntro = {
    label: 'Experience',
    title: 'Professional experience and *education.*',
    body: 'Commercial software engineering in a delivery team, backed by a Bachelor of Software Engineering and a grounding in data quality, process discipline and customer service.',
};

export const timeline = [
    {
        time: '2026 – Present',
        title: 'Software Engineer, WebDev Technologies Limited',
        copy: 'Lead developer on Peza Venue, a venue-booking marketplace in active development, built with Laravel, Supabase, React and Tailwind CSS.',
        duties: [
            'Analyse requirements and translate them into features for listings, reservations, scheduling and availability.',
            'Design and develop features across the front end, back end and database layers.',
            'Test, debug and resolve defects so features perform to specification.',
            'Maintain and support the platform, shipping fixes and improvements.',
            'Collaborate with the engineering team in an agile workflow, using Git and GitHub for version control.',
        ],
        org: orgs.webdev,
    },
    {
        time: '2025',
        title: 'Docufree Workflow Placement, Wiphan',
        copy: 'Document verification, data handling and quality assurance within enterprise systems, following consistent process compliance to protect accuracy and data integrity.',
        org: orgs.wiphan,
    },
    {
        time: '2020 – 2022',
        title: 'Sales Assistant & Cashier, Pep Stores Zambia',
        copy: 'Customer service, cash handling and stock control at the Kafue store, supporting day-to-day sales operations in a fast-paced retail environment.',
        org: orgs.pep,
    },
];

export const educationIntro = {
    label: 'Education',
    title: 'Formal training in software *engineering.*',
};

export const educationItems = [
    {
        time: 'Conferred 2026',
        title: 'Bachelor of Software Engineering (with Distinction)',
        copy: 'Zambia University College of Technology. Studies completed December 2025; degree conferred 2026.',
        org: orgs.zut,
    },
];

/* --------------------------------------------------------------------------------- Contact */

export const contactIntro = {
    label: 'Contact',
    title: 'Available for Software Engineer *roles.*',
    body: 'Email is the fastest way to reach me for roles, interviews or technical discussions. My CV, GitHub and LinkedIn are linked below.',
    // Stock clip from Mixkit (mixkit.co/free-stock-video/47321), free to use under the Mixkit Free License.
    backdrop: { src: assetUrl('videos/code-closeup.mp4'), poster: assetUrl('videos/code-closeup.webp') },
};
