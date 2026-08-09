export const profile = {
    name: 'Amarnath Sathani',
    titles: ['Quality Assurance Lead', 'AI Quality Engineer', 'Senior SDET'],
    email: '117amarnath@gmail.com',
    phone: '+91 99636 46527',
    location: 'Hyderabad, India',
    resumeUrl: '/resume',
    github: 'https://github.com/amarsaahu',
    linkedin: 'https://www.linkedin.com/in/amarnath-sathani-813727105/',
    summary:
        'Quality Assurance Lead with 9+ years of experience in enterprise SaaS quality engineering. Currently leading a team of 9 QE engineers across 13 product modules at AccelQ — spanning AI platform services (LLM Gateway, Semantic Services + Qdrant, Converse), authentication (Keycloak SSO), distribution & dynamic agents, and CI/CD integrations. Reduced regression cycle from 8 hours to 90 minutes and cut production defects by 40% year-over-year.'
};

export const heroStats = [
    { label: 'Years of experience', value: '9+' },
    { label: 'QE engineers led', value: '9' },
    { label: 'Product modules owned', value: '13' },
    { label: 'Regression cycle', value: '8h → 90m' }
];

export const experience = [
    {
        company: 'AccelQ Solutions India Pvt Ltd',
        role: 'Senior QA Specialist  ·  Quality Assurance Lead',
        period: 'Oct 2019 — Present',
        location: 'Hyderabad, India',
        highlights: [
            'Lead a team of 9 QE engineers across 13 product modules of an enterprise SaaS codeless automation and agile management platform.',
            'Own end-to-end quality for the AI platform stack — LLM Gateway (token accounting, model routing, provider management, cost tracking), Semantic Services + Code Processor (Qdrant vector indexing, RabbitMQ messaging, embedding pipeline), and Converse (conversational test design, prompt flow, scenario generation, execution).',
            'Cut regression cycle from ~8 hours to ~90 minutes through targeted automation, parallel execution, and quality-gate redesign.',
            'Reduced production defects by ~40% year-over-year via shift-left partnerships, improved RCA loops, and higher-signal test data.',
            'Own quality for Authentication & SSO on Keycloak — auth flows, authorization, roles/groups/clients, and token lifecycle.',
            'Validate Distribution & Dynamic Agents subsystem — agent registration, allocation, scaling, and execution flow across the platform.',
            'Test External APIs & Integrations including webhooks and integrations with Jira, Azure DevOps, and Salesforce.',
            'Cover CI/CD Integrations end-to-end and validate the AccelQ CI/CD plugin family — Jenkins, Bamboo, Azure DevOps, GitLab, TeamCity, TFS — including build triggers, deployment flow, and automation hooks.',
            'Validate Storage Services (file handling, object storage, lifecycle) and Redis-based caching (invalidation, distributed caching, performance).',
            'Test Dashboard analytics — widgets, metrics, data sources, and end-to-end reporting workflow.',
            'Design and validate RAG pipelines: chunking, embedding quality, retrieval precision, grounding checks, and hallucination detection.',
            'Run LLM evaluation across releases: prompt regression, response quality, factual accuracy, safety, and latency budgets against golden datasets.',
            'Own release gates in CI/CD (Jenkins, Bamboo, TeamCity, Azure DevOps, TFS) — smoke, regression, contract, and integration suites per commit and per release.',
            'Drive cross-browser and cross-platform validation, mobile automation with Appium, and execution across cloud device farms (BrowserStack, Sauce Labs, LambdaTest / TestMu) plus in-house physical device labs.',
            'Mentor QE engineers on automation architecture, API testing, AI evaluation, and release ownership.'
        ],
        domains: ['E-commerce', 'CRM', 'Payroll', 'Enterprise SaaS', 'Retail', 'Travel']
    },
    {
        company: 'Accenture Solutions Pvt Ltd',
        role: 'Software Test Engineer  ·  Uber Engagement',
        period: 'Jun 2016 — Oct 2019',
        location: 'Hyderabad, India',
        highlights: [
            'Delivered end-to-end quality on multiple live Uber applications across Android, iOS, and Web — including Rider, Driver, and internal operator tools.',
            'Authored and executed test cases for booking flows, driver–rider matching, real-time trip lifecycle, geolocation and mapping, fare calculation, payments, and account management.',
            'Gathered requirements and analysed acceptance criteria directly with client stakeholders across time zones; participated in sprint planning, refinement, and release readiness reviews.',
            'Owned regression coverage across mobile and web releases and managed defect lifecycle from discovery through verification and closure.',
            'Applied testing across verification, validation, and multiple levels — smoke, functional, integration, regression, and UAT support — on a fast-moving global product.',
            'Recognised with the "Star of the Business" award in 2017 and 2018 for consistent quality contributions on the Uber engagement.'
        ]
    }
];

export const education = [
    {
        degree: 'Bachelor of Engineering — Information Technology',
        institution: 'Sri Indu College of Engineering & Technology, JNTUH',
        period: '2012 — 2016',
        location: 'Hyderabad, India',
        detail: 'GPA: 70%'
    },
    {
        degree: 'Intermediate',
        institution: 'APRJC (Andhra Pradesh Residential Junior College)',
        period: '2010 — 2012',
        location: 'Andhra Pradesh, India',
        detail: 'Score: 94.2%'
    }
];

export const aiCapabilities = [
    {
        title: 'LLM Gateway Quality',
        description:
            'Own validation of token consumption, credit usage, request lifecycle, model routing, provider management, and cost tracking across Converse and other AI features.',
        stack: ['LLM Routing', 'Token Metering', 'Cost Tracking', 'Providers']
    },
    {
        title: 'Semantic Services & Code Processor',
        description:
            'End-to-end quality for semantic indexing, Code Processor architecture, Qdrant vector database, RabbitMQ messaging infrastructure, and the indexing workflow.',
        stack: ['Qdrant', 'Embeddings', 'RabbitMQ', 'Semantic Search']
    },
    {
        title: 'Converse — Conversational Test Design',
        description:
            'Full quality ownership of Converse: prompt flow, scenario generation, test plan creation, execution flow, hallucination guardrails, and troubleshooting.',
        stack: ['LLM', 'Prompt Eval', 'Grounding', 'Multi-turn']
    },
    {
        title: 'AI Platform Ingestion',
        description:
            'Validate the AI platform ingestion pipeline that feeds semantic services and downstream retrieval — data quality, throughput, and pipeline resilience.',
        stack: ['Ingestion', 'Pipelines', 'Data Quality']
    }
];

export const skills = [
    {
        category: 'AI & GenAI',
        items: [
            'LLM Gateway Testing',
            'RAG Validation',
            'LLM Evaluation',
            'Prompt Engineering',
            'Prompt Regression',
            'Semantic Search Testing',
            'Qdrant',
            'Vector Databases',
            'Embeddings',
            'AI Workflow Testing'
        ]
    },
    {
        category: 'Quality Engineering',
        items: [
            'Test Automation',
            'Codeless Automation',
            'API Automation',
            'BDD',
            'TDD',
            'Regression Testing',
            'Performance Testing',
            'Mobile Testing (Android / iOS)',
            'Release Validation',
            'Agile'
        ]
    },
    {
        category: 'Backend & Data',
        items: [
            'REST APIs',
            'Microservices',
            'PostgreSQL',
            'Elasticsearch',
            'RabbitMQ',
            'Keycloak (SSO)',
            'Redis Cache',
            'Object Storage Services',
            'SQL'
        ]
    },
    {
        category: 'Programming',
        items: ['Java', 'JavaScript', 'SQL', 'HTML', 'CSS']
    },
    {
        category: 'DevOps & Cloud',
        items: [
            'Jenkins',
            'Bamboo',
            'Azure DevOps',
            'GitLab CI',
            'TeamCity',
            'TFS',
            'AWS',
            'Docker',
            'Git',
            'CI/CD Plugin Validation'
        ]
    },
    {
        category: 'Device Farms & Mobile',
        items: [
            'BrowserStack',
            'Sauce Labs',
            'LambdaTest (TestMu)',
            'Appium',
            'Android',
            'iOS',
            'Physical Device Labs'
        ]
    },
    {
        category: 'Tools',
        items: ['Postman', 'JMeter', 'Selenium', 'Jira / Phabricator', 'Zendesk']
    }
];

export const projects = [
    {
        title: 'LLM Gateway Quality',
        description:
            'Own validation of the LLM Gateway — the layer routing requests across models and providers, metering tokens, tracking cost, and gating Converse and other AI features.',
        tech: ['LLM Routing', 'Token Metering', 'Cost Tracking', 'Multi-provider'],
        impact: 'Guardrails for AI cost and reliability across every Converse release'
    },
    {
        title: 'Semantic Services + Code Processor',
        description:
            'End-to-end quality for semantic indexing, Code Processor architecture, Qdrant vector DB, and the RabbitMQ-driven ingestion + indexing workflow.',
        tech: ['Qdrant', 'RabbitMQ', 'Embeddings', 'Indexing'],
        impact: 'Reliable retrieval quality feeding every AI feature in the product'
    },
    {
        title: 'Converse — Conversational Test Design',
        description:
            'Quality owner for Converse: prompt flow, scenario generation, test plan creation, execution flow, and troubleshooting across multi-turn interactions.',
        tech: ['LLM', 'Prompt Eval', 'Grounding', 'Multi-turn'],
        impact: 'Shipped with hallucination guardrails and safe-rollback strategy'
    },
    {
        title: 'Distribution & Dynamic Agents',
        description:
            'Validated the agent execution subsystem — agent registration, allocation, autoscaling, and execution flow — that powers distributed test runs across environments.',
        tech: ['Agents', 'Scaling', 'Orchestration', 'Distributed Systems'],
        impact: 'Confidence in agent scaling behaviour under production load'
    },
    {
        title: 'Regression Excellence Program',
        description:
            'Rebuilt the regression architecture across 13 product modules — targeted automation, parallel execution, quality-gate redesign, and higher-signal test data.',
        tech: ['Regression', 'CI/CD', 'Parallelism', 'Observability'],
        impact: 'Regression cycle 8h → 90min · Production defects −40% YoY'
    },
    {
        title: 'Uber — Mobile & Web QA (Accenture)',
        description:
            'End-to-end quality on Uber projects spanning Android, iOS, and web. Requirements analysis, functional coverage, and release validation with client stakeholders.',
        tech: ['Android', 'iOS', 'Web', 'Manual & Automation'],
        impact: 'Star of the Business award — 2017 & 2018'
    }
];

export const coreCompetencies = [
    'AI Platform Quality (LLM Gateway, Semantic Services, Converse)',
    'RAG Pipeline & Vector DB Validation (Qdrant, RabbitMQ)',
    'Authentication & SSO (Keycloak)',
    'Distribution & Dynamic Agents',
    'API & Contract Testing',
    'CI/CD Quality Gates',
    'Cross-Browser & Cross-Platform Automation',
    'Mobile Automation (Android / iOS · Appium)',
    'Performance & Load Testing',
    'Regression Architecture & Observability',
    'QE Team Leadership (9 engineers)',
    'Release Engineering'
];

export const achievements = [
    'Cut regression cycle from ~8 hours to ~90 minutes across 13 product modules',
    'Reduced production defects by ~40% year-over-year',
    'Lead a team of 9 QE engineers across the AI platform, backend, and CI/CD stack',
    'Own quality for the LLM Gateway, Semantic Services + Code Processor, and Converse',
    'Star of the Business Award — Accenture (2017 & 2018) for Uber engagement',
    'Mentored QE engineers and established quality best practices across teams'
];

export const languages = [
    { name: 'English', level: 'Full Professional' },
    { name: 'Telugu', level: 'Native / Bilingual' },
    { name: 'Hindi', level: 'Limited Working' }
];

export const interests = ['Photography', 'Cricket', 'Travelling', 'Trading', 'Watching Movies'];
