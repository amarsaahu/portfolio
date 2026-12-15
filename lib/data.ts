export const profile = {
    name: 'Amarnath Sathani',
    titles: ['Quality Assurance Lead', 'AI Quality Engineering'],
    email: '117amarnath@gmail.com',
    phone: '+91 99636 46527',
    location: 'Hyderabad, India',
    resumeUrl: '/resume',
    github: 'https://github.com/amarsaahu',
    linkedin: 'https://www.linkedin.com/in/amarnath-sathani-813727105/',
    summary:
        'Quality Assurance Lead with 10+ years of experience in enterprise SaaS quality engineering. Currently leading a team of 9 QE engineers across 13 product modules at AccelQ — spanning AI platform services (LLM Gateway, Semantic Services + Qdrant, Converse), authentication (Keycloak SSO), distribution & dynamic agents, and CI/CD integrations. Reduced regression cycle from 8 hours to 90 minutes and cut production defects by 40% year-over-year.'
};

export const heroStats = [
    { label: 'Years of experience', value: '10+' },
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
            'Lead a team of 9 QE engineers across 13 product modules of AccelQ, an enterprise SaaS codeless automation platform — owning test strategy, work allocation, and quality sign-off for every release.',
            'Run release readiness end-to-end: regression planning, defect triage with developers across modules, fix verification, and the final go / no-go call.',
            'Cut regression cycle from ~8 hours to ~90 minutes through targeted automation, parallel execution, and quality-gate redesign.',
            'Reduced production defects by ~40% year-over-year via shift-left testing in the dev cycle, tighter RCA loops, and higher-signal test data.',
            'Own quality for the Autopilot AI stack — LLM Gateway (model routing, token and cost tracking), Semantic Services with Qdrant and RabbitMQ, and Converse (AI-driven test design and generation).',
            'Validate Autopilot across multiple LLM providers — OpenAI GPT, Anthropic Claude, Google Gemini, and AWS Bedrock — including provider switching, output consistency, and image-based inputs.',
            'Validate enterprise application command libraries for Oracle Fusion, Workday, and SAP, including migration of SAP commands into the core framework.',
            'Own quality for core platform services — Keycloak authentication & SSO, distributed execution agents, CI/CD plugins (Jenkins, Bamboo, Azure DevOps, GitLab, TeamCity, TFS), and integrations with Jira, Azure DevOps, and Salesforce.',
            'Drive web, mobile, and cross-browser validation — including the mobile test recorder and Appium automation — across BrowserStack, Sauce Labs, LambdaTest, and in-house device labs.',
            'Mentor QE engineers on test design, API testing, AI evaluation, and release ownership.'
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
        title: 'LLM Evaluation & Prompt Regression',
        description:
            'Evaluate LLM responses across releases using golden datasets — response quality, factual accuracy, hallucination detection, safety checks, and latency budgets. Run prompt regression to catch drift between model versions.',
        stack: ['Golden Datasets', 'Hallucination Detection', 'Prompt Regression', 'Latency Budgets']
    },
    {
        title: 'RAG Pipeline Validation',
        description:
            'Validate the full retrieval-augmented generation pipeline: chunking strategy, embedding quality, retrieval precision, context grounding, and end-to-end response accuracy against known ground truths.',
        stack: ['Chunking', 'Retrieval Precision', 'Grounding Checks', 'Recall@k']
    },
    {
        title: 'Vector & Embedding Quality',
        description:
            'Test Qdrant vector indexing, embedding pipeline correctness, similarity thresholds, index freshness, and semantic search relevance — ensuring retrieval quality holds as data and models evolve.',
        stack: ['Qdrant', 'Embedding Drift', 'Semantic Relevance', 'Index Validation']
    },
    {
        title: 'AI Workflow & Pipeline Testing',
        description:
            'End-to-end validation of AI ingestion and orchestration pipelines — data quality gates, RabbitMQ message flow, model routing correctness, token accounting, and pipeline resilience under load.',
        stack: ['Pipeline Testing', 'RabbitMQ', 'Data Quality Gates', 'Model Routing']
    }
];

export const coreQACapabilities = [
    {
        title: 'Functional & Regression Testing',
        description:
            'Full product functional coverage — test case design, smoke, sanity, exploratory, and regression across every AccelQ module. Own release regression strategy across 13 modules with parallel execution and quality gates.',
        stack: ['Test Case Design', 'Smoke & Sanity', 'Regression', 'Exploratory Testing']
    },
    {
        title: 'API & Integration Testing',
        description:
            'Validate REST APIs, microservice contracts, webhook flows, and third-party integrations — Jira, Azure DevOps, Salesforce — covering request/response contracts, error handling, auth headers, and end-to-end integration correctness.',
        stack: ['REST APIs', 'Contract Testing', 'Webhooks', 'Integration Flows']
    },
    {
        title: 'Performance & Load Testing',
        description:
            'Design and execute load, stress, and soak tests using JMeter. Identify bottlenecks, validate SLAs, test Redis caching behaviour, and assess system resilience under production-scale traffic.',
        stack: ['JMeter', 'Load Testing', 'SLA Validation', 'Redis Cache Testing']
    },
    {
        title: 'Cross-platform, Mobile & Release Readiness',
        description:
            'Cross-browser and cross-platform validation, mobile automation with Appium on Android and iOS, execution across cloud device farms (BrowserStack, Sauce Labs, LambdaTest) and in-house labs. Own release readiness gates end-to-end.',
        stack: ['Appium', 'BrowserStack', 'Selenium', 'Release Gates']
    }
];

export const skills = [
    {
        category: 'AI & GenAI',
        items: [
            'LLM Gateway Testing',
            'Multi-provider LLMs (GPT, Claude, Gemini, Bedrock)',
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
        category: 'Leadership',
        items: [
            'QA Team Leadership',
            'Test Strategy & Planning',
            'Release Go / No-Go',
            'Defect Triage',
            'Cross-team Coordination',
            'Mentoring'
        ]
    },
    {
        category: 'Enterprise Apps',
        items: ['Oracle Fusion', 'Workday', 'SAP']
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
        title: 'Autopilot — Converse',
        description:
            'Quality owner for Converse, AccelQ\'s AI-powered conversational test design feature. Covers prompt flow, scenario generation, test plan creation, multi-turn execution, hallucination guardrails, and safe-rollback strategy.',
        tech: ['Conversational AI', 'Prompt Eval', 'Scenario Generation', 'Multi-turn'],
        impact: 'Shipped with hallucination guardrails and safe-rollback strategy'
    },
    {
        title: 'Autopilot — LLM Gateway',
        description:
            'Validate the LLM Gateway — the layer that routes requests across AI providers (GPT, Claude, Gemini, Bedrock), meters token consumption, tracks credit usage and cost, and gates access for Converse and other Autopilot features.',
        tech: ['Model Routing', 'Token Metering', 'Cost Tracking', 'Provider Management'],
        impact: 'AI cost and reliability guardrails across every Autopilot release'
    },
    {
        title: 'Autopilot — Semantic Services & Code Processor',
        description:
            'End-to-end quality for the semantic indexing layer: Code Processor architecture, Qdrant vector DB indexing, RabbitMQ-driven ingestion pipeline, and embedding workflow validation.',
        tech: ['Qdrant', 'RabbitMQ', 'Embeddings', 'Semantic Indexing'],
        impact: 'Retrieval quality foundation for all AI features in the product'
    },
    {
        title: 'Core Platform — Distribution & Dynamic Agents',
        description:
            'Validated the agent execution subsystem — agent registration, allocation, autoscaling, and execution flow — that powers distributed and parallel test runs across environments.',
        tech: ['Agent Orchestration', 'Autoscaling', 'Distributed Execution', 'Registration Flow'],
        impact: 'Confident agent scaling behaviour validated under production load'
    },
    {
        title: 'Core Platform — CI/CD Plugin Suite',
        description:
            'End-to-end validation of the AccelQ CI/CD plugin family — Jenkins, Bamboo, Azure DevOps, GitLab CI, TeamCity, and TFS — covering build triggers, pipeline hooks, deployment flow, and integration contracts.',
        tech: ['Jenkins', 'Bamboo', 'Azure DevOps', 'GitLab CI', 'TeamCity'],
        impact: 'Reliable CI/CD integrations across all major build and release platforms'
    },
    {
        title: 'Core Platform — Authentication & SSO',
        description:
            'Own quality for AccelQ\'s Keycloak-based authentication: auth flows, SSO, roles, groups, client configuration, token lifecycle, and authorization edge cases.',
        tech: ['Keycloak', 'SSO', 'OAuth 2.0', 'Token Lifecycle'],
        impact: 'Zero auth regressions across major releases'
    },
    {
        title: 'Enterprise Apps — Oracle Fusion, Workday & SAP',
        description:
            'Validated AccelQ\'s command libraries for enterprise applications — new Oracle Fusion and Workday commands, SAP user-extension commands migrated into the core framework, and matching-logic changes that make commands more resilient.',
        tech: ['Oracle Fusion', 'Workday', 'SAP', 'Command Libraries'],
        impact: 'Reliable codeless automation for major ERP and HCM platforms'
    },
    {
        title: 'Regression Excellence Program',
        description:
            'Rebuilt regression architecture across 13 product modules — targeted automation, parallel execution, quality-gate redesign, and higher-signal test data to cut cycle time and production defects.',
        tech: ['Regression Architecture', 'Parallel Execution', 'CI/CD Gates', 'Observability'],
        impact: 'Regression cycle 8h → 90min · Production defects −40% YoY'
    },
    {
        title: 'Uber — Mobile & Web QA (Accenture)',
        description:
            'End-to-end quality on live Uber apps across Android, iOS, and web — Rider, Driver, and internal tools. Requirements analysis, functional coverage, and release validation with global stakeholders.',
        tech: ['Android', 'iOS', 'Web', 'Functional & Regression'],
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
