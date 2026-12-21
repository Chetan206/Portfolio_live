import type {
  Certification,
  Education,
  Experience,
  NavLink,
  Profile,
  Project,
  SkillGroup,
} from './types';

// TODO: replace the LinkedIn and GitHub URLs with your real profile links.
export const profile: Profile = {
  name: 'Chetan Bansal',
  role: 'Salesforce Developer',
  location: 'Mathura, Uttar Pradesh',
  phone: '+91 7300586001',
  email: 'chetanbansal664@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chetan-bansal-384a8126b/',
  github: 'https://github.com/Chetan206',
  summary:
    'Final-year B.Tech Computer Science student with 8 months of Salesforce Developer internship experience on a live industry project. Skilled in Apex, Triggers, SOQL, SOSL, Flows and Salesforce security configuration. Seeking a Salesforce Developer role to build efficient and scalable CRM solutions.',
  typingRoles: [
    'Salesforce Developer',
    'Apex & LWC Enthusiast',
    'Full Stack Developer',
    'Data Analyst',
    'CRM Automation Builder',
  ],
};

export const navLinks: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '8', label: 'Months Salesforce Dev' },
  { value: '10', label: 'Months Industry Exp.' },
  { value: '3', label: 'Key Projects' },
  { value: '3', label: 'Certifications' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Salesforce',
    icon: '☁️',
    items: [
      'Apex',
      'Apex Triggers',
      'SOQL',
      'SOSL',
      'Lightning Web Components',
      'Flows',
      'Salesforce Admin',
      'Profiles',
      'Permission Sets',
      'OWD',
      'Sharing Rules',
    ],
  },
  {
    title: 'Programming & Web',
    icon: '💻',
    items: ['Java', 'JavaScript', 'React.js', 'HTML', 'CSS', 'OOP'],
  },
  {
    title: 'Databases & Backend',
    icon: '🗄️',
    items: ['MySQL Server', 'SQL', 'Firebase'],
  },
  {
    title: 'Data Analysis',
    icon: '📊',
    items: ['Python', 'Pandas', 'SQL', 'Excel', 'Power BI', 'Data Visualization'],
  },
  {
    title: 'Tools',
    icon: '🛠️',
    items: ['VS Code', 'Postman', 'GitHub', 'Netlify', 'Excel', 'Power BI'],
  },
  {
    title: 'AI Tools',
    icon: '🤖',
    items: ['ChatGPT', 'Claude', 'Gemini'],
  },
  {
    title: 'Professional',
    icon: '🤝',
    items: ['Time Management', 'Teamwork', 'Leadership'],
  },
];

export const experiences: Experience[] = [
  {
    role: 'Salesforce Developer Intern',
    company: 'CloudEspacio',
    duration: '8 Months',
    points: [
      'Implemented Salesforce solutions on a live industry project.',
      'Developed business logic, triggers, automation and data queries using Apex and SOQL.',
      'Applied OOP concepts to build scalable and reusable code.',
      'Configured platform security and user management using Salesforce Admin tools.',
    ],
  },
  {
    role: 'Front-End Developer Intern',
    company: 'CloudEspacio',
    duration: '2 Months',
    points: [
      'Built responsive, user-friendly web interfaces.',
      'Strengthened core skills in HTML, CSS and JavaScript.',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'FixIt: On-Demand Repair Services Platform',
    tag: 'Salesforce Admin',
    description:
      'A platform concept connecting customers with local technicians for appliance, electronics and vehicle repairs.',
    points: [
      'Configured Profiles, Permission Sets and Role Hierarchy to secure access for customers, technicians and admins.',
      'Set up OWD and Sharing Rules to control record visibility between technicians and service teams.',
      'Designed Flows to automate technician assignment, status updates and customer notifications.',
      'Customized apps, objects and page layouts to streamline service-request tracking.',
    ],
    tech: ['Flows', 'Profiles', 'Permission Sets', 'Role Hierarchy', 'OWD', 'Sharing Rules'],
  },
  {
    title: 'Personal Portfolio Website',
    tag: 'Web Development',
    description:
      'A responsive portfolio website to showcase skills, projects and experience.',
    points: [
      'Developed a responsive portfolio website with React.js.',
      'Used Firebase as the backend for data storage.',
      'Designed an interactive and visually appealing user interface.',
    ],
    tech: ['React.js', 'Firebase', 'CSS'],
  },
  {
    title: 'Retail Sales Performance Dashboard',
    tag: 'Data Analytics',
    description:
      'An end-to-end analysis of retail sales data to find top products, regional trends and monthly revenue growth.',
    points: [
      'Wrote SQL queries to extract, join and aggregate sales, product and customer tables.',
      'Cleaned and explored the data in Python (Pandas) to handle missing values and outliers.',
      'Used Excel pivot tables and formulas for quick summaries and KPI checks.',
      'Built an interactive Power BI dashboard showing revenue, profit and region-wise trends.',
    ],
    tech: ['SQL', 'Python', 'Pandas', 'Excel', 'Power BI'],
  },
];

export const certifications: Certification[] = [
  { name: 'SQL (Intermediate)', issuer: 'HackerRank' },
  { name: 'CSS (Basic)', issuer: 'HackerRank' },
  { name: 'Prompt Engineering', issuer: 'Simplilearn' },
];

export const education: Education[] = [
  {
    degree: 'B.Tech in Computer Science',
    school: 'GLA University, Mathura',
    date: 'Expected June 2027',
  },
  {
    degree: 'Diploma in Computer Science',
    school: 'Government Polytechnic, Palwal',
    date: 'June 2023',
  },
];

export const activities: string[] = [
  'Coordinated SRIJAN, the cultural fest of GLA University (September 2025).',
];
