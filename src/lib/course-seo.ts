type CourseProfile = {
  category: string;
  match: string;
  focus: string;
  tools: string;
  outcome: string;
  audience: string;
  skills: string;
};

const profiles: CourseProfile[] = [
  { category: "MICROSOFT", match: "azure data", focus: "cloud data foundations", tools: "Azure data services, storage, and analytics workflows", outcome: "organize and prepare data for reporting", audience: "Learners preparing to work with cloud data and analytics services.", skills: "Cloud data concepts, storage, analytics, and responsible data handling." },
  { category: "MICROSOFT", match: "azure developer", focus: "cloud application development", tools: "Azure compute, identity, and deployment services", outcome: "plan and deploy a secure cloud application", audience: "Developers building their first production-minded cloud applications.", skills: "Application hosting, identity integration, deployment, and cloud debugging." },
  { category: "MICROSOFT", match: "azure administrator", focus: "Azure administration", tools: "Azure portal, role-based access, networking, and monitoring", outcome: "configure and operate common cloud resources", audience: "IT learners moving into cloud operations and administration.", skills: "Resource management, identity, networking, monitoring, and cost controls." },
  { category: "MICROSOFT", match: "azure", focus: "Azure cloud fundamentals", tools: "Azure portal, core cloud services, and guided configuration exercises", outcome: "identify and configure foundational cloud resources", audience: "Learners beginning their cloud-computing journey.", skills: "Cloud concepts, core Azure services, security basics, and cost awareness." },
  { category: "MICROSOFT", match: "ai fundamentals", focus: "artificial intelligence fundamentals and practical prompt engineering", tools: "prompt engineering, generative AI tools, Azure AI services, and responsible-AI checklists", outcome: "apply core AI concepts and tools to study, work, and freelance tasks", audience: "Students, beginners, and freelancers in Pakistan building practical, responsible AI skills.", skills: "Artificial intelligence basics, machine-learning concepts, prompt engineering, generative AI, and responsible use." },
  { category: "MICROSOFT", match: "security", focus: "Microsoft security fundamentals", tools: "identity controls, security dashboards, and threat-response scenarios", outcome: "apply foundational protection and access-control practices", audience: "Learners building a foundation in security operations and digital safety.", skills: "Identity, least privilege, threat awareness, compliance, and secure configuration." },
  { category: "MICROSOFT", match: "power platform", focus: "low-code app and workflow automation", tools: "Power Apps, Power Automate, and Dataverse", outcome: "turn a routine business process into a simple app or workflow", audience: "Business and technology learners interested in practical automation.", skills: "Low-code app design, workflow automation, data modeling, and process improvement." },
  { category: "MICROSOFT", match: "microsoft 365", focus: "Microsoft 365 productivity and collaboration", tools: "Microsoft 365 apps, shared workspaces, and cloud documents", outcome: "organize collaborative work and manage common productivity tasks", audience: "Students and professionals seeking stronger everyday digital-work skills.", skills: "Cloud collaboration, document workflows, information sharing, and productivity." },
  { category: "MICROSOFT", match: "word", focus: "professional document creation", tools: "Microsoft Word styles, templates, tables, and review tools", outcome: "produce clear, consistently formatted business documents", audience: "Learners who create reports, applications, or client-facing documents.", skills: "Document structure, formatting, templates, review, and accessible content." },
  { category: "MICROSOFT", match: "excel", focus: "spreadsheet analysis and business reporting", tools: "Excel formulas, tables, PivotTables, and charts", outcome: "clean, analyze, and communicate business data", audience: "Learners who use spreadsheets for study, operations, or business decisions.", skills: "Formulas, data organization, analysis, visualization, and reporting." },
  { category: "MICROSOFT", match: "powerpoint", focus: "visual presentation design", tools: "PowerPoint layouts, slide masters, charts, and speaker notes", outcome: "turn a message into a focused, polished presentation", audience: "Learners preparing classroom, business, or client presentations.", skills: "Visual hierarchy, slide structure, data storytelling, and presentation delivery." },
  { category: "MICROSOFT", match: "power bi financial", focus: "financial reporting and business intelligence", tools: "Power Query, DAX measures, and Power BI financial dashboards", outcome: "model financial data and surface decision-ready indicators", audience: "Finance and analytics learners who need repeatable performance reporting.", skills: "Financial data modeling, measures, variance analysis, and dashboard reporting." },
  { category: "MICROSOFT", match: "power bi", focus: "business intelligence and data visualization", tools: "Power Query, data models, DAX, and Power BI reports", outcome: "transform data into useful interactive dashboards", audience: "Learners moving from spreadsheets into business intelligence.", skills: "Data preparation, semantic models, measures, and visual storytelling." },
  { category: "MICROSOFT", match: "teams", focus: "digital team collaboration", tools: "Microsoft Teams channels, meetings, files, and collaboration settings", outcome: "coordinate work and share information across a team", audience: "Students and professionals working in distributed or hybrid teams.", skills: "Team workspaces, meetings, file collaboration, and communication practices." },
  { category: "MICROSOFT", match: "intune", focus: "endpoint and device management", tools: "Microsoft Intune, device compliance policies, and identity controls", outcome: "manage and protect an organization's connected devices", audience: "IT learners responsible for endpoint administration and access.", skills: "Device enrollment, compliance, application management, and access policy." },
  { category: "AMAZON_ECOMMERCE", match: "product research", focus: "Amazon product opportunity analysis", tools: "Amazon search data, competitor listings, and product-research spreadsheets", outcome: "compare demand, competition, costs, and potential margins", audience: "New and growing sellers validating products before investing in inventory.", skills: "Demand research, competition analysis, sourcing checks, and margin estimation." },
  { category: "AMAZON_ECOMMERCE", match: "private label", focus: "Amazon private-label launch planning", tools: "Seller Central, supplier comparison, listing research, and launch checklists", outcome: "shape a differentiated product offer and launch plan", audience: "Entrepreneurs planning a private-label product launch.", skills: "Positioning, sourcing, product pages, launch operations, and brand basics." },
  { category: "AMAZON_ECOMMERCE", match: "wholesale", focus: "Amazon wholesale operations", tools: "supplier records, invoices, Seller Central, and profitability spreadsheets", outcome: "evaluate suppliers and manage repeatable wholesale workflows", audience: "Sellers building a compliant, data-informed wholesale operation.", skills: "Supplier evaluation, documentation, margin analysis, and inventory planning." },
  { category: "AMAZON_ECOMMERCE", match: "arbitrage", focus: "retail arbitrage and resale analysis", tools: "product scanners, marketplace fee estimates, and sourcing spreadsheets", outcome: "screen resale opportunities against fees, demand, and costs", audience: "Resellers learning to assess retail-to-marketplace opportunities.", skills: "Sourcing, fee calculation, offer comparison, and inventory discipline." },
  { category: "AMAZON_ECOMMERCE", match: "listing optimization", focus: "Amazon product-listing optimization", tools: "keyword research, listing analytics, image briefs, and Seller Central", outcome: "make product pages clearer and more relevant to shopper intent", audience: "Sellers improving product discoverability and detail-page quality.", skills: "Search terms, titles, feature copy, images, and listing performance." },
  { category: "AMAZON_ECOMMERCE", match: "ppc", focus: "Amazon pay-per-click advertising", tools: "Sponsored Products reports, keyword targeting, and bid analysis", outcome: "manage campaigns against relevant traffic and contribution margin", audience: "Sellers seeking a more measured approach to marketplace advertising.", skills: "Campaign structure, search-term analysis, bids, budgets, and optimization." },
  { category: "AMAZON_ECOMMERCE", match: "brand registry", focus: "Amazon brand protection and registry workflows", tools: "brand records, trademark documentation, and Seller Central tools", outcome: "organize brand assets and use available protection features", audience: "Brand owners preparing to manage and protect their marketplace presence.", skills: "Brand documentation, registry readiness, listing control, and protection workflows." },
  { category: "AMAZON_ECOMMERCE", match: "seller growth", focus: "Amazon seller growth operations", tools: "Seller Central reports, customer metrics, and inventory dashboards", outcome: "prioritize improvements using sales and operational signals", audience: "Active sellers looking to improve the reliability of their business.", skills: "Performance metrics, customer experience, inventory, and growth planning." },
  { category: "AMAZON_ECOMMERCE", match: "fba operations", focus: "Amazon FBA inventory and fulfillment operations", tools: "Seller Central, inbound shipment plans, and inventory reports", outcome: "coordinate replenishment and resolve common fulfillment issues", audience: "Sellers managing stock through Fulfillment by Amazon.", skills: "Inbound logistics, inventory health, replenishment, and fulfillment workflows." },
  { category: "AMAZON_ECOMMERCE", match: "international selling", focus: "cross-border marketplace selling", tools: "marketplace research, landed-cost models, and compliance checklists", outcome: "evaluate a new market before committing stock or spend", audience: "Sellers considering expansion to additional countries or marketplaces.", skills: "Market selection, taxes and duties, logistics, localization, and compliance." },
  { category: "AMAZON_ECOMMERCE", match: "kdp", focus: "Amazon Kindle Direct Publishing", tools: "KDP publishing dashboards, manuscript files, and book metadata", outcome: "prepare and publish a reader-ready digital or print title", audience: "Writers and creators exploring self-publishing.", skills: "Manuscript preparation, metadata, cover planning, pricing, and launch basics." },
  { category: "AMAZON_ECOMMERCE", match: "handmade", focus: "Amazon Handmade business operations", tools: "product photography, marketplace listings, and order workflows", outcome: "present handmade products clearly and manage customer orders", audience: "Makers turning craft products into an online business.", skills: "Product presentation, pricing, listing quality, and order management." },
  { category: "AI_ML", match: "machine learning", focus: "machine-learning model development", tools: "Python, scikit-learn workflows, datasets, and evaluation metrics", outcome: "train and evaluate models against an appropriate validation set", audience: "Learners progressing from data concepts into applied machine learning.", skills: "Data preparation, supervised learning, validation, metrics, and model limits." },
  { category: "AI_ML", match: "python", focus: "Python programming for AI", tools: "Python, notebooks, data libraries, and model APIs", outcome: "prepare data and connect code to practical AI tasks", audience: "Python learners who want to apply programming to AI workflows.", skills: "Python foundations, data handling, APIs, and AI application patterns." },
  { category: "AI_ML", match: "deep learning", focus: "deep-learning model concepts", tools: "neural-network examples, Python notebooks, and evaluation workflows", outcome: "understand and experiment with multi-layer model architectures", audience: "Learners with basic programming or machine-learning experience.", skills: "Neural networks, training, loss functions, evaluation, and overfitting." },
  { category: "AI_ML", match: "generative ai", focus: "generative AI application design", tools: "large-language-model APIs, prompt patterns, and retrieval workflows", outcome: "prototype useful AI features with grounded, testable behavior", audience: "Builders exploring practical generative-AI applications.", skills: "Model APIs, prompting, retrieval, evaluation, and safe application design." },
  { category: "AI_ML", match: "prompt", focus: "prompt design and evaluation", tools: "structured prompts, model interfaces, and test-case libraries", outcome: "make AI instructions clearer and assess output quality", audience: "Professionals and creators using generative AI in everyday workflows.", skills: "Instruction design, context, examples, evaluation, and responsible use." },
  { category: "AI_ML", match: "natural language", focus: "natural-language processing", tools: "Python text-processing libraries, language models, and evaluation data", outcome: "prepare and analyze text for common language tasks", audience: "Learners interested in applying AI to written language and documents.", skills: "Text preprocessing, classification, language models, and evaluation." },
  { category: "AI_ML", match: "computer vision", focus: "computer-vision applications", tools: "image datasets, Python vision libraries, and model metrics", outcome: "prepare image data and assess recognition results", audience: "Learners exploring image analysis and visual AI systems.", skills: "Image preparation, classification, detection concepts, and evaluation." },
  { category: "AI_ML", match: "mlops", focus: "machine-learning deployment and operations", tools: "model registries, versioned datasets, deployment pipelines, and monitoring", outcome: "package models and track their behavior after deployment", audience: "Developers and data practitioners preparing to operationalize models.", skills: "Reproducibility, deployment, model monitoring, drift, and release workflows." },
  { category: "AI_ML", match: "product management", focus: "AI product planning", tools: "user research, product requirements, model evaluation, and risk reviews", outcome: "scope useful AI features with measurable value and clear limits", audience: "Product and business professionals shaping AI-enabled services.", skills: "Problem framing, data readiness, evaluation, risk, and product delivery." },
  { category: "AI_ML", match: "responsible ai", focus: "responsible AI practices", tools: "risk assessments, evaluation sets, documentation, and oversight controls", outcome: "identify and reduce foreseeable harms in AI use", audience: "Teams evaluating, building, or adopting AI systems responsibly.", skills: "Fairness, privacy, transparency, safety, and human oversight." },
  { category: "AI_ML", match: "data science", focus: "data science with Python", tools: "Python, pandas, notebooks, visualization, and statistical summaries", outcome: "turn raw data into a clear, evidence-based analysis", audience: "Learners building practical analytical skills with Python.", skills: "Data cleaning, exploration, visualization, statistics, and communication." },
  { category: "AI_ML", match: "artificial intelligence", focus: "artificial-intelligence foundations", tools: "AI use-case examples, model concepts, and responsible-use frameworks", outcome: "explain core AI approaches and evaluate appropriate use cases", audience: "Beginners who want a grounded introduction to artificial intelligence.", skills: "AI concepts, machine learning, generative systems, and responsible adoption." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "shopify store", focus: "Shopify store operations", tools: "Shopify admin, product catalogs, collections, and order workflows", outcome: "organize a store and manage day-to-day commerce tasks", audience: "New merchants and e-commerce assistants working with Shopify.", skills: "Catalog setup, collections, orders, store settings, and operations." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "shopify theme", focus: "Shopify theme development", tools: "Liquid templates, theme settings, HTML, CSS, and storefront previews", outcome: "customize a storefront while keeping layouts usable and maintainable", audience: "Web designers and developers working on Shopify storefronts.", skills: "Theme structure, Liquid, responsive layouts, accessibility, and customization." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "conversion optimization", focus: "e-commerce conversion optimization", tools: "analytics, customer journeys, A/B-test plans, and storefront audits", outcome: "identify friction and prioritize evidence-based improvements", audience: "Store owners and marketers improving the shopping experience.", skills: "Funnel analysis, usability, experimentation, trust, and measurement." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "search engine optimization", focus: "search-engine optimization", tools: "search-console data, keyword research, technical checks, and content briefs", outcome: "improve crawlability and create content aligned with search intent", audience: "Website owners and marketers building sustainable organic visibility.", skills: "Technical SEO, on-page structure, search intent, content, and internal links." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "social media", focus: "social-media marketing", tools: "content calendars, platform analytics, and audience research", outcome: "plan useful posts and measure engagement against clear goals", audience: "Creators and small businesses managing social channels.", skills: "Audience fit, content planning, publishing, community, and measurement." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "content marketing", focus: "content marketing strategy", tools: "audience research, editorial calendars, briefs, and performance analytics", outcome: "publish helpful content tied to a defined audience and objective", audience: "Marketers and founders building a consistent content program.", skills: "Audience insight, content strategy, editorial planning, distribution, and measurement." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "email marketing", focus: "email marketing automation", tools: "segmentation, lifecycle flows, campaign analytics, and consent practices", outcome: "send relevant messages through measurable customer journeys", audience: "Marketers building retention and lifecycle communication.", skills: "Segmentation, automation, deliverability, consent, and campaign analysis." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "tiktok shop", focus: "TikTok Shop commerce execution", tools: "product catalogs, creator content, seller tools, and commerce analytics", outcome: "connect product discovery with a clear, measurable shopping path", audience: "Merchants and creators exploring social commerce.", skills: "Catalog readiness, short-form content, creator partnerships, and order metrics." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "freelancing", focus: "freelance business development", tools: "portfolio briefs, proposals, scope documents, and client communication", outcome: "present services clearly and manage client work professionally", audience: "New and independent freelancers developing a sustainable practice.", skills: "Positioning, proposals, project scope, communication, and delivery." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "google ads", focus: "Google Ads campaign management", tools: "keyword planning, conversion tracking, campaign reports, and budget controls", outcome: "structure campaigns around relevant intent and measurable results", audience: "Marketers and business owners responsible for paid search.", skills: "Campaign structure, keywords, bidding, conversion tracking, and optimization." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "business growth", focus: "small-business growth planning", tools: "customer research, offer design, channel metrics, and growth experiments", outcome: "prioritize practical growth opportunities and track their results", audience: "Founders and operators improving a small or growing business.", skills: "Market focus, customer value, channel selection, experimentation, and metrics." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "whatsapp commerce", focus: "WhatsApp commerce workflows", tools: "WhatsApp Business catalogs, customer-service scripts, and consent-based messaging", outcome: "support product discovery and customer questions through messaging", audience: "Small businesses serving customers through direct conversations.", skills: "Catalog setup, customer support, order communication, and privacy-conscious outreach." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "digital marketing strategy", focus: "digital marketing strategy", tools: "audience research, channel plans, campaign briefs, and measurement frameworks", outcome: "connect marketing activity to clear customer and business goals", audience: "Marketers and founders planning coordinated digital campaigns.", skills: "Positioning, channel selection, content, measurement, and iteration." },
  { category: "DIGITAL_MARKETING_SHOPIFY", match: "shopify", focus: "Shopify e-commerce growth", tools: "Shopify storefront settings, product pages, and commerce analytics", outcome: "improve the customer journey from product discovery to purchase", audience: "Merchants and e-commerce teams building on Shopify.", skills: "Storefront operations, product presentation, customer experience, and analytics." },
  { category: "MEDICAL_HEALTH", match: "environment health", focus: "environmental health and workplace safety", tools: "hazard registers, inspection checklists, and safety-management procedures", outcome: "identify hazards and document practical risk controls", audience: "Learners supporting workplace health, safety, or environmental programs.", skills: "Hazard identification, risk controls, incident reporting, and safety systems." },
  { category: "MEDICAL_HEALTH", match: "nutrition", focus: "nutrition and dietetics foundations", tools: "dietary assessment, evidence review, and client-centered planning", outcome: "interpret nutrition information and support realistic healthy habits", audience: "Learners interested in nutrition education and health-support roles.", skills: "Nutrition assessment, food patterns, counseling, evidence, and referral boundaries." },
  { category: "MEDICAL_HEALTH", match: "first aid", focus: "first aid and safety response", tools: "scene-assessment steps, emergency-response checklists, and practical scenarios", outcome: "recognize common emergencies and follow an appropriate response sequence", audience: "Learners seeking foundational awareness of first aid and safety.", skills: "Scene safety, initial assessment, emergency escalation, and basic response principles." },
  { category: "MEDICAL_HEALTH", match: "healthcare assistant", focus: "healthcare-assistant foundations", tools: "care checklists, communication practices, and patient-support scenarios", outcome: "support daily care while respecting dignity and role boundaries", audience: "Learners preparing for entry-level patient-support responsibilities.", skills: "Patient communication, observation, infection prevention, and safe escalation." },
  { category: "MEDICAL_HEALTH", match: "public health", focus: "public-health and community wellness", tools: "community data, prevention frameworks, and program-planning templates", outcome: "plan and evaluate practical population-health activities", audience: "Learners interested in community health and prevention work.", skills: "Health promotion, population needs, program measures, and community engagement." },
  { category: "MEDICAL_HEALTH", match: "medical coding", focus: "medical-coding foundations", tools: "clinical documentation examples, coding references, and case exercises", outcome: "connect documented clinical information to structured coding concepts", audience: "Learners exploring administrative and medical-records roles.", skills: "Medical terminology, documentation review, coding concepts, and accuracy." },
  { category: "MEDICAL_HEALTH", match: "patient care", focus: "patient-care coordination", tools: "handoff checklists, care plans, and communication workflows", outcome: "organize information and support continuity across care settings", audience: "Learners supporting patient-service and care-coordination teams.", skills: "Care communication, documentation, coordination, and safe escalation." },
  { category: "MEDICAL_HEALTH", match: "clinical research", focus: "clinical-research operations", tools: "study documentation, protocol workflows, and participant-safety checklists", outcome: "understand how research activities are coordinated and recorded", audience: "Learners interested in clinical-trial support and research administration.", skills: "Protocol adherence, documentation, participant protection, and study coordination." },
  { category: "GYM_FITNESS", match: "fitness", focus: "fitness and wellness coaching", tools: "goal-setting templates, readiness screens, and progress tracking", outcome: "support sustainable activity habits within a coach's scope", audience: "Learners interested in fitness coaching and wellness support.", skills: "Goal setting, readiness, adherence, progress, and referral boundaries." },
  { category: "GYM_FITNESS", match: "personal training", focus: "personal-training foundations", tools: "client screening, exercise progressions, and training logs", outcome: "plan and adapt sessions around client goals and readiness", audience: "New and aspiring personal trainers.", skills: "Client assessment, exercise technique, programming, and safe progression." },
  { category: "GYM_FITNESS", match: "sports nutrition", focus: "sports-nutrition foundations", tools: "training schedules, dietary assessment, and evidence-based planning", outcome: "align fueling habits with activity and recovery needs", audience: "Fitness professionals and learners interested in sports nutrition.", skills: "Fueling, hydration, recovery, assessment, and appropriate referral." },
  { category: "GYM_FITNESS", match: "strength and conditioning", focus: "strength and conditioning", tools: "training cycles, movement patterns, and performance tracking", outcome: "structure progressive training while monitoring recovery", audience: "Coaches and learners planning physical-performance programs.", skills: "Strength principles, conditioning, progression, recovery, and performance measures." },
  { category: "GYM_FITNESS", match: "yoga", focus: "yoga and mobility coaching", tools: "movement sequences, mobility assessments, and adaptable session plans", outcome: "guide controlled movement within a participant's comfortable range", audience: "Learners interested in movement, mobility, and yoga instruction.", skills: "Mobility, cueing, sequencing, adaptation, and safe range of motion." },
  { category: "GYM_FITNESS", match: "gym business", focus: "gym and fitness-business operations", tools: "member journeys, scheduling, service standards, and retention measures", outcome: "organize a member-focused facility and review its operations", audience: "Fitness professionals and operators running a gym or studio.", skills: "Member experience, service delivery, retention, safety, and operations." },
];

const defaults: Record<string, Omit<CourseProfile, "category" | "match">> = {
  MICROSOFT: { focus: "Microsoft productivity and cloud skills", tools: "Microsoft 365 and Azure learning resources", outcome: "complete common productivity and technology tasks", audience: "Learners building practical Microsoft technology and productivity skills.", skills: "Cloud concepts, productivity workflows, collaboration, and digital problem-solving." },
  AMAZON_ECOMMERCE: { focus: "Amazon marketplace business skills", tools: "Seller Central, marketplace research, and operating checklists", outcome: "make better-informed marketplace and seller decisions", audience: "Current and aspiring online marketplace sellers.", skills: "Product research, marketplace operations, customer experience, and business metrics." },
  AI_ML: { focus: "artificial-intelligence and data skills", tools: "Python examples, model workflows, and evaluation checklists", outcome: "apply AI concepts to a practical, clearly scoped problem", audience: "Learners building practical AI, machine-learning, or data skills.", skills: "Data preparation, AI concepts, evaluation, and responsible application." },
  DIGITAL_MARKETING_SHOPIFY: { focus: "digital marketing and e-commerce skills", tools: "campaign planning, analytics, and online commerce platforms", outcome: "plan and measure a practical digital growth activity", audience: "Marketers, creators, and e-commerce business owners.", skills: "Audience research, content, digital channels, and performance measurement." },
  MEDICAL_HEALTH: { focus: "healthcare and wellness foundations", tools: "evidence-based learning resources, checklists, and case exercises", outcome: "apply foundational concepts while respecting professional scope", audience: "Learners exploring healthcare, community wellness, or support roles.", skills: "Health communication, documentation, safety, and appropriate escalation." },
  GYM_FITNESS: { focus: "fitness and wellness skills", tools: "training plans, movement examples, and progress tracking", outcome: "support safe, goal-oriented physical activity", audience: "Learners building fitness, coaching, or wellness-business skills.", skills: "Movement, programming, coaching, progress, and safe practice." },
};

export function courseSeoDetails(title: string, category: string) {
  const normalizedTitle = title.toLowerCase();
  const profile = profiles.find(
    (candidate) =>
      candidate.category === category && normalizedTitle.includes(candidate.match),
  ) ?? {
    category,
    match: "",
    ...(defaults[category] ?? {
      focus: "practical technology and professional skills",
      tools: "guided lessons and practical exercises",
      outcome: "apply the course concepts to common work tasks",
      audience: "Learners looking to build practical, job-relevant skills.",
      skills: "Core concepts, practical application, and assessment preparation.",
    }),
  };

  return {
    description: `Learn ${profile.focus} through ${title}, with practical use of ${profile.tools} to ${profile.outcome}. Self-paced study includes an assessment; learners who pass may request an optional verifiable SkillDuck certificate.`,
    coreSkill: profile.focus,
    outcome: profile.outcome,
    audience: profile.audience,
    skills: profile.skills,
    tools: profile.tools,
  };
}

export function isAiFundamentalsCourse(course: { title: string; category: string }) {
  return course.category === "MICROSOFT" && course.title.trim().toLowerCase() === "ai fundamentals";
}

export function courseMetaDescription(course: { title: string; category: string }) {
  if (isAiFundamentalsCourse(course)) {
    return "Learn Artificial Intelligence basics, prompt engineering, machine learning concepts, and real-world AI tools with a self-paced AI Fundamentals course and verifiable certificate for students and beginners in Pakistan.";
  }

  const { coreSkill } = courseSeoDetails(course.title, course.category);
  return `Learn ${course.title} online: build ${coreSkill}. Pass the assessment to request an optional verifiable SkillDuck certificate.`;
}

export function formatCourseDuration(seconds: number) {
  const minutes = Math.ceil(Math.max(0, seconds) / 60);
  if (!minutes) return "Self-paced";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.ceil(minutes / 60);
  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
}

export function courseFaqs(course: {
  title: string;
  category: string;
  lessonCount: number;
  estimatedSeconds: number;
}) {
  const details = courseSeoDetails(course.title, course.category);
  const lessonLabel = course.lessonCount === 1 ? "lesson" : "lessons";
  const durationAnswer = course.estimatedSeconds > 0
    ? `The published lessons have an estimated study time of about ${formatCourseDuration(course.estimatedSeconds)}. The course is self-paced, so your actual completion time depends on review and practice.`
    : `The course is self-paced${course.lessonCount ? ` and currently has ${course.lessonCount} published ${lessonLabel}` : ""}. Review the lesson materials and allow time for practice; there is no fixed weekly schedule.`;

  return [
    {
      question: `Is ${course.title} suitable for beginners?`,
      answer: `${details.audience} Check the syllabus to see the topics covered and start with any foundations you need; learning is self-paced.`,
    },
    {
      question: `What practical skills will I learn in ${course.title}?`,
      answer: `The course focuses on ${details.skills} You will work toward being able to ${details.outcome}, using ${details.tools}.`,
    },
    {
      question: `How long does ${course.title} take to complete?`,
      answer: durationAnswer,
    },
    {
      question: `Can I earn a verifiable certificate for ${course.title}?`,
      answer: "Learning and the assessment are available without upfront certificate payment. After passing the assessment, you may submit the certificate payment for review; once approved, the SkillDuck certificate has a unique ID that can be verified online.",
    },
  ];
}

export function courseDescription(course: {
  title: string;
  category: string;
  description: string | null;
}) {
  const supplied = course.description?.trim();
  if (supplied && !/^professional certificate pathway\s*:/i.test(supplied)) {
    return supplied;
  }

  return courseSeoDetails(course.title, course.category).description;
}
