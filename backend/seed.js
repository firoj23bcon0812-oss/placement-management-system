// Run: npm run seed   -> creates 1 admin, 1 company and 12 sample jobs
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');

const inDays = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({ email: { $in: ['admin@college.com', 'hr@techcorp.com'] } });
  await Job.deleteMany({});
  await Application.deleteMany({});
  await User.create({ name: 'Placement Cell', email: 'admin@college.com', password: 'admin123', role: 'admin' });
  const company = await User.create({ name: 'TechCorp', email: 'hr@techcorp.com', password: 'company123', role: 'company' });

  const jobs = [
    { title: 'Software Engineer', company: 'TechCorp', description: 'Build and ship scalable web applications with a modern JavaScript stack.', location: 'Bengaluru', package: '12 LPA', type: 'Full-time', minCgpa: 7, deadline: inDays(30) },
    { title: 'Data Analyst Intern', company: 'DataWorks', description: '6-month analytics internship working with SQL, Excel and dashboards.', location: 'Remote', package: '30k / month', type: 'Internship', minCgpa: 6, deadline: inDays(20) },
    { title: 'Frontend Developer', company: 'PixelCraft', description: 'Create responsive, accessible user interfaces using React and Next.js.', location: 'Pune', package: '9 LPA', type: 'Full-time', minCgpa: 6.5, deadline: inDays(25) },
    { title: 'Backend Developer', company: 'CloudNine Systems', description: 'Design REST APIs and microservices with Node.js and MongoDB.', location: 'Hyderabad', package: '11 LPA', type: 'Full-time', minCgpa: 7, deadline: inDays(28) },
    { title: 'Machine Learning Engineer', company: 'NeuraLabs', description: 'Train, evaluate and deploy ML models for real-world products.', location: 'Bengaluru', package: '16 LPA', type: 'Full-time', minCgpa: 8, deadline: inDays(35) },
    { title: 'UI/UX Design Intern', company: 'DesignHive', description: 'Work with product designers on wireframes, prototypes and user research.', location: 'Remote', package: '25k / month', type: 'Internship', minCgpa: 5.5, deadline: inDays(15) },
    { title: 'DevOps Engineer', company: 'InfraStack', description: 'Automate CI/CD pipelines, containers and cloud infrastructure on AWS.', location: 'Gurugram', package: '13 LPA', type: 'Full-time', minCgpa: 7, deadline: inDays(32) },
    { title: 'Business Analyst', company: 'FinEdge Consulting', description: 'Gather requirements, analyse data and bridge business and tech teams.', location: 'Mumbai', package: '8 LPA', type: 'Full-time', minCgpa: 6.5, deadline: inDays(22) },
    { title: 'Cybersecurity Analyst', company: 'SecureNet', description: 'Monitor threats, run vulnerability assessments and harden systems.', location: 'Noida', package: '10 LPA', type: 'Full-time', minCgpa: 7, deadline: inDays(27) },
    { title: 'Mobile App Developer', company: 'AppNest', description: 'Build cross-platform Android and iOS apps using Flutter or React Native.', location: 'Jaipur', package: '8.5 LPA', type: 'Full-time', minCgpa: 6, deadline: inDays(26) },
    { title: 'QA / Test Engineer Intern', company: 'QualityFirst', description: 'Write manual and automated test cases and report bugs on live products.', location: 'Chennai', package: '20k / month', type: 'Internship', minCgpa: 5.5, deadline: inDays(18) },
    { title: 'Technical Support Associate', company: 'HelpDesk Pro', description: 'Part-time support role helping customers troubleshoot software issues.', location: 'Remote', package: '15k / month', type: 'Part-time', minCgpa: 5, deadline: inDays(40) }
  ];

  const extra = {
    "Software Engineer": [
      "Responsibilities: develop and maintain web apps, write clean tested code, join code reviews and sprint planning. Skills: JavaScript/TypeScript, React, Node.js, SQL/NoSQL, Git, data structures.",
      "Not applicable (direct full-time role)"
    ],
    "Data Analyst Intern": [
      "Responsibilities: clean and analyse datasets, build dashboards, present weekly insights. Skills: SQL, Excel, Python/pandas, Power BI or Tableau.",
      "Yes - PPO up to 8 LPA on strong performance"
    ],
    "Frontend Developer": [
      "Responsibilities: turn designs into responsive UIs, optimise performance, ensure accessibility. Skills: HTML, CSS, JavaScript, React/Next.js, REST APIs.",
      "Not applicable (direct full-time role)"
    ],
    "Backend Developer": [
      "Responsibilities: design REST APIs, model databases, write unit tests, monitor services. Skills: Node.js/Express, MongoDB, authentication (JWT), Docker basics.",
      "Not applicable (direct full-time role)"
    ],
    "Machine Learning Engineer": [
      "Responsibilities: prepare data, train and evaluate models, deploy them as APIs. Skills: Python, scikit-learn, PyTorch/TensorFlow, statistics, MLOps basics.",
      "Not applicable (direct full-time role)"
    ],
    "UI/UX Design Intern": [
      "Responsibilities: create wireframes and prototypes, run user interviews, support the design system. Skills: Figma, user research, visual design basics.",
      "Yes - PPO up to 6 LPA on strong performance"
    ],
    "DevOps Engineer": [
      "Responsibilities: build CI/CD pipelines, manage containers and cloud infra, set up monitoring. Skills: Linux, Docker, Kubernetes, AWS, Terraform, scripting.",
      "Not applicable (direct full-time role)"
    ],
    "Business Analyst": [
      "Responsibilities: gather requirements, analyse business data, write BRDs, coordinate with tech teams. Skills: Excel, SQL, communication, process mapping.",
      "Not applicable (direct full-time role)"
    ],
    "Cybersecurity Analyst": [
      "Responsibilities: monitor alerts, run vulnerability scans, respond to incidents, write security reports. Skills: networking, Linux, SIEM tools, OWASP Top 10.",
      "Not applicable (direct full-time role)"
    ],
    "Mobile App Developer": [
      "Responsibilities: build and publish Android/iOS apps, integrate APIs, fix bugs. Skills: Flutter or React Native, Dart/JavaScript, Firebase, Git.",
      "Not applicable (direct full-time role)"
    ],
    "QA / Test Engineer Intern": [
      "Responsibilities: write test cases, run manual and automated tests, log bugs. Skills: testing fundamentals, Selenium or Cypress, basic SQL.",
      "Yes - PPO up to 5 LPA on strong performance"
    ],
    "Technical Support Associate": [
      "Responsibilities: answer customer tickets, troubleshoot software issues, document solutions. Skills: communication, problem solving, basic networking.",
      "Possible conversion to full-time based on performance"
    ]
  };
  await Job.insertMany(jobs.map((j) => ({ ...j, jd: extra[j.title][0], ppo: extra[j.title][1], postedBy: company._id })));
  console.log(`Seeded ${jobs.length} jobs!\n  Admin:   admin@college.com / admin123\n  Company: hr@techcorp.com / company123`);
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
