import { HexCell } from './hexTypes';

// Fallback content for experience entries saved before hexagons became
// admin-editable (no `hexagons` field in the stored data yet). Keeps the
// live site rendering exactly what it did before, until an admin opens
// the Work tab and saves — at which point the real data takes over.
export const DEFAULT_MOATABLE_HEXAGONS: HexCell[] = [
  {
    id: 'moatable-my-role',
    label: 'My Role',
    bgColor: '#F7F8FD',
    textColor: '#193c57',
    tooltip: 'View my role',
    popupTitle: 'Moatable | Full-stack Development',
    popupContentHtml:
      '<p>I work across the stack on two products, Lofty (Billing/Payment) and Trucker Path (Fleet), from database schemas and Spring Boot microservices to React and Vue interfaces.</p><ul><li><strong>Backend:</strong> Build RESTful APIs with Java and Spring Boot for billing, payment and fleet features.</li><li><strong>Frontend:</strong> Build features in React and Vue, and improve React performance.</li><li><strong>Data and messaging:</strong> Design schemas, optimize SQL queries and indexes, connect services with Kafka, and cache with Redis to speed up API responses.</li><li><strong>Delivery:</strong> Containerize services with Docker and support CI/CD pipelines.</li><li><strong>Leadership:</strong> Lead a team of 3-4 engineers, owning task planning, code reviews and release quality.</li><li><strong>Documentation:</strong> Write coding conventions, API and feature specifications to speed up onboarding.</li></ul>',
  },
  {
    id: 'moatable-moatable',
    label: 'Moatable',
    bgColor: '#0167C4',
    textColor: '#FFFFFF',
    tooltip: 'View Moatable information',
    popupTitle: 'Moatable | Information',
    popupContentHtml:
      '<p>Moatable, Inc. (MTBL) builds SaaS products for businesses. I work on both of its main platforms:</p><ul><li><strong>Lofty:</strong> an all-in-one real estate platform. I work on Billing and Payment.</li><li><strong>Trucker Path:</strong> a platform for the trucking and logistics industry. I work on Fleet.</li></ul><p>The company was formerly Renren Inc. and changed its name to Moatable on June 22, 2023, reflecting its move from B2C internet to vertical B2B SaaS.</p>',
  },
  {
    id: 'moatable-logo',
    label: 'Moatable',
    bgColor: '',
    textColor: '',
    imageUrl: './work/moatable.jpeg',
    link: 'https://moatable.com/',
    tooltip: 'Visit Official Website',
  },
  {
    id: 'moatable-billing-system',
    label: 'Billing System',
    bgColor: '#356D9B',
    textColor: '#FFFFFF',
    tooltip: 'View Project Details',
    popupTitle: 'Moatable | Billing System',
    popupContentHtml:
      '<p>The Billing System is an internal tool that helps the sales team manage Lofty’s subscriptions and payments.</p><ul><li>Built Spring Boot services for billing APIs and payment status tracking.</li><li>Integrated third-party payment gateways.</li><li>Added idempotency and audit logging to keep billing and payment records accurate.</li><li>Worked with the Payment SDK, a JavaScript library that lets products such as Lofty collect card details through a secure iframe.</li></ul><p><strong>Tech stack:</strong> Java, Spring Boot, MySQL, Vue, Webpack.</p>',
  },
  {
    id: 'moatable-navpro',
    label: 'Nav Pro',
    bgColor: '#F7F8FD',
    textColor: '#356D9B',
    tooltip: 'View Project Details',
    popupTitle: 'Moatable | NavPro',
    popupContentHtml:
      '<p>NavPro is a product in the Trucker Path ecosystem with AI-powered features for fleet management.</p><ul><li>Built an AI agent that lets users manage fleet operations in natural language.</li><li>Connected an LLM to backend APIs through tool calling, so the agent can query fleet data and automate routine tasks.</li><li>Developed and maintained the Spring Boot microservices and RESTful APIs behind fleet features.</li></ul>',
  },
  {
    id: 'moatable-tech-stack',
    label: 'Tech Stack',
    bgColor: '#3b5cde',
    textColor: '#FFFFFF',
    tooltip: 'View my tech stack',
    popupTitle: 'Moatable | Tech Stack',
    popupContentHtml:
      '<ul><li><strong>Backend:</strong> Java, Spring Boot, Microservices, REST APIs</li><li><strong>Frontend:</strong> React, Vue, Vuex, React Query, Vite, Webpack</li><li><strong>Data and messaging:</strong> MySQL, PostgreSQL, Redis, Kafka</li><li><strong>AI:</strong> LLM integration, tool calling</li><li><strong>Infrastructure:</strong> AWS, Docker, Kubernetes, CI/CD with Jenkins</li><li><strong>Tools:</strong> Git, GitLab, Jira, Figma</li><li><strong>Methodology:</strong> Agile Scrum</li></ul>',
  },
];

export const DEFAULT_SALESHOOD_HEXAGONS: HexCell[] = [
  {
    id: 'saleshood-my-role',
    label: 'My Role',
    bgColor: '#1A569A',
    textColor: '#FFFFFF',
    tooltip: 'View my role',
    popupTitle: 'SalesHood | My Role',
    popupContentHtml:
      '<p>Focusing on Frontend development, get hands-on experience on: Typescript, React, Redux, React Query, Axios, Ant Design, Storybook, Jest, Testing Library, Playwright, Figma.</p><p>Developed and maintained Client Sites - a micro frontend project, optimized performance using code splitting, lazy loading, reducing bundle size and improving page load time.</p><p>Contribute to UI kit development.</p>',
  },
  {
    id: 'saleshood-tech',
    label: 'Tech Stack',
    bgColor: '#356D9B',
    textColor: '#FFFFFF',
    tooltip: 'View tech-stack of the product',
    popupTitle: 'SalesHood | Tech Stacks',
    popupContentHtml:
      '<ul><li>Cloud-based infrastructure: Amazon Web Services (AWS) </li><li>Database: MySQL</li><li>Back end frameworks: Ruby on Rails, Hanami (Ruby language).</li><li>Front end libraries: React, Redux, React Query, Ant Design.</li><li>Design tool: Figma.</li><li>Development environments: Docker, Nix.</li><li>Tools: Bitbucket, Jira, Jenkins.</li><li>Methodologies: Agile Scrum.</li></ul>',
  },
  {
    id: 'saleshood-logo',
    label: 'SalesHood',
    bgColor: '',
    textColor: '',
    imageUrl: './work/shlogo.png',
    link: 'https://www.saleshood.com/',
  },
  {
    id: 'saleshood-client-sites',
    label: 'Client Sites',
    bgColor: '#F7F8FD',
    textColor: '#356D9B',
    tooltip: 'View Client Sites functionalities',
    popupTitle: 'SalesHood | Client Sites',
    popupContentHtml:
      '<p>Client Sites in one of the primary features in SalesHood product, which enhances sales performance by working as digital sales rooms.</p><ul><li>Sell how buyers want to buy. </li><li>Empower your sellers to create Digital Sales Rooms, complete with mutual plans, call notes, and AI content recommendations.</li> <li>Report on which buyers are engaged and how much pipeline is influenced. </li></ul>',
  },
  {
    id: 'saleshood-saleshood',
    label: 'SalesHood',
    bgColor: '#5CD3A0',
    textColor: '#FFFFFF',
    tooltip: 'View SalesHood information',
    popupTitle: 'SalesHood | Information',
    popupContentHtml:
      '<p>SalesHood was founded in May 2013 by Elay Cohen and Arthur Do. The company is based in San Francisco, California</p><p></p><p>SalesHood platform includes these main features: </p><p><strong>Sales Content:</strong> Organize sales content in one place and measure revenue impact.</p><p><strong>Client Site-Digital Sales Rooms:</strong> Empower sellers to create Digital Sales Rooms, complete with mutual plans, and AI content recommendations</p><p><strong>Coaching:</strong> Scale pitch practice and messaging alignment with AI-powered video role-playing.</p><p><strong>Training:</strong> Create personalized Learning Paths for onboarding and ongoing training.</p>',
  },
];

export function getDefaultHexagonsByCompany(company: string): HexCell[] {
  if (company === 'Moatable') {
    return DEFAULT_MOATABLE_HEXAGONS;
  }
  if (company === 'SalesHood') {
    return DEFAULT_SALESHOOD_HEXAGONS;
  }
  return [];
}
