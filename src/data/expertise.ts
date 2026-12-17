// Single source for the team, Salesforce clouds and certifications.
// Used by the home page summary (StatsSection) and the /expertise page.

// NOTE: headcounts are placeholders. Replace with the real numbers before launch.
export const TEAM = [
  { n: 8, label: 'Salesforce certified developers', text: 'Apex, Lightning Web Components, Flows and integrations.' },
  { n: 6, label: 'Full stack developers', text: 'MERN, Java and Python web applications and APIs.' },
];

// ---------- Full stack ----------

export const STACKS = [
  { name: 'MERN', tech: 'MongoDB · Express · React · Node.js', text: 'JavaScript end to end. Fast to build and ideal for SaaS products, dashboards and real-time apps.' },
  { name: 'Java', tech: 'Java · Spring Boot · PostgreSQL', text: 'Robust, high-load systems for enterprise, finance and trading platforms.' },
  { name: 'Python', tech: 'Python · Django · FastAPI', text: 'Data-heavy applications, fast APIs, automation and AI integrations.' },
];

export const FULLSTACK_SERVICES = [
  { name: 'Web apps and SaaS products', text: 'Customer-facing products, from first release to scale.' },
  { name: 'E-commerce and trading platforms', text: 'Secure checkouts, catalogues, order flows and real-time data.' },
  { name: 'REST and GraphQL APIs', text: 'Well-documented APIs and integrations with your systems.' },
  { name: 'Admin panels and dashboards', text: 'Internal tools and reporting your team uses every day.' },
  { name: 'Cloud and DevOps', text: 'AWS setup, Docker, CI/CD pipelines, monitoring and backups.' },
  { name: 'Performance and security reviews', text: 'Find and fix slow pages, weak spots and technical debt.' },
];

export const TECH_GROUPS = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'Java', 'Spring Boot', 'Python', 'Django', 'FastAPI'] },
  { title: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'] },
  { title: 'Cloud and DevOps', items: ['AWS', 'Docker', 'GitHub Actions', 'Nginx', 'Linux'] },
  { title: 'Testing', items: ['Jest', 'Cypress', 'Selenium', 'Postman'] },
];

export const TECH_COUNT = TECH_GROUPS.reduce((n, g) => n + g.items.length, 0);

// ---------- Salesforce ----------

export const CLOUDS = [
  { name: 'Sales Cloud', text: 'Leads, opportunities, forecasting and sales automation.' },
  { name: 'Service Cloud', text: 'Cases, omni-channel routing, knowledge and service consoles.' },
  { name: 'Revenue Cloud', text: 'Quote-to-cash: CPQ, pricing, billing and revenue management.' },
  { name: 'Commerce Cloud', text: 'B2B and B2C storefronts connected to your CRM.' },
  { name: 'Experience Cloud', text: 'Customer, partner and member portals.' },
  { name: 'Marketing Cloud', text: 'Journeys, email, segmentation and campaign automation.' },
  { name: 'Data Cloud', text: 'Unified customer profiles and real-time data activation.' },
  { name: 'Agentforce', text: 'Design and implementation of AI agents on Salesforce.' },
  { name: 'MuleSoft', text: 'API-led integration between Salesforce and your systems.' },
  { name: 'Field Service', text: 'Scheduling, dispatch and mobile work for field teams.' },
  { name: 'Education Cloud', text: 'Student lifecycle, admissions and advising.' },
  { name: 'Manufacturing Cloud', text: 'Sales agreements, account forecasting and partner visibility.' },
  { name: 'Media Cloud', text: 'Advertising sales and subscriber management for media companies.' },
  { name: 'Public Sector', text: 'Licensing, permits, case management and citizen services.' },
];

export const CERT_GROUPS = [
  { title: 'Administration and development', certs: ['Platform Administrator II', 'Platform App Builder', 'Platform Developer I', 'Platform Developer II'] },
  { title: 'Architecture', certs: ['Sharing and Visibility Architect'] },
  { title: 'Agentforce and data', certs: ['Agentforce Specialist', 'Agentforce Sales Consultant', 'Agentforce Service Consultant', 'Data Cloud Consultant'] },
  { title: 'Cloud and industry consulting', certs: ['Revenue Management Consultant', 'Field Service Consultant', 'Education Cloud Consultant', 'Experience Cloud Consultant', 'Media Cloud Consultant'] },
];

export const CERT_COUNT = CERT_GROUPS.reduce((n, g) => n + g.certs.length, 0);
