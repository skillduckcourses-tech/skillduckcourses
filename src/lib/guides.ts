export type GuideInline = string | { text: string; href: string };

export type GuideBlock =
  | { type: "paragraph"; parts: GuideInline[] }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; description: string }[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  readingTime: string;
  takeaways: string[];
  sections: { heading: string; blocks: GuideBlock[] }[];
  relatedCourses: { slug: string; title: string }[];
  relatedGuides: { slug: string; title: string }[];
};

export const guides: Guide[] = [
  {
    slug: "ai-fundamentals-study-roadmap-pakistan",
    title: "AI Fundamentals Study Roadmap for Beginners in Pakistan (2026)",
    description: "A beginner-friendly AI study roadmap for Pakistan covering artificial intelligence concepts, prompt engineering, responsible tool use, and certificate preparation.",
    readingTime: "7 min read",
    takeaways: [
      "Understand how AI, machine learning, and generative AI relate without treating them as interchangeable.",
      "Practise prompt design by setting a clear task, context, constraints, and output format.",
      "Check AI outputs for accuracy, bias, privacy risks, and unsupported claims.",
      "Prepare for the course assessment through steady review and applied practice.",
    ],
    sections: [
      {
        heading: "Build a foundation in core AI concepts",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "Start by learning the basic vocabulary. Artificial intelligence is a broad field; machine learning uses data to identify patterns or make predictions, while generative AI creates new text, images, or other content in response to a prompt. Deep learning is one family of machine-learning approaches, not a synonym for every AI tool.",
            ],
          },
          {
            type: "list",
            items: [
              "Learn what training data, models, predictions, and inference mean.",
              "Compare classification and prediction tasks with generative tasks.",
              "Remember that an AI output can be fluent and still be incorrect or incomplete.",
            ],
          },
          {
            type: "paragraph",
            parts: [
              "The ",
              { text: "AI Fundamentals course", href: "/course/ai-fundamentals" },
              " provides a structured starting point for students, beginners, and freelancers who want to connect these ideas with practical AI tools.",
            ],
          },
        ],
      },
      {
        heading: "Learn prompt engineering through small experiments",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "A useful prompt makes the task and expected result clear. State the goal, provide only relevant context, add constraints, and describe the output format. For example, ask an AI tool to summarize a public article into five points for a beginner, then check every point against the source.",
            ],
          },
          {
            type: "steps",
            items: [
              { title: "Set a clear task", description: "Use a specific verb such as summarize, compare, classify, or draft." },
              { title: "Add context and constraints", description: "Identify the audience, provide necessary source material, and set limits such as length or tone." },
              { title: "Specify the format", description: "Request a table, checklist, outline, or other format that makes the result easy to review." },
              { title: "Evaluate and refine", description: "Check facts, note gaps, and revise the prompt based on what the first response missed." },
            ],
          },
          {
            type: "paragraph",
            parts: [
              "Use fictional or public information when practising. Do not paste private student records, client data, passwords, or confidential employer material into AI tools unless the tool and your organization explicitly allow it.",
            ],
          },
        ],
      },
      {
        heading: "Practise with real-world AI tools responsibly",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "Choose a small task relevant to your studies, work, or freelance services: organize public research notes, draft an outline, or classify a sample dataset. Keep the original material, review the output, and be transparent when AI assistance is relevant. This turns tool use into a skill you can explain rather than a result you cannot verify.",
            ],
          },
          {
            type: "list",
            items: [
              "Verify important facts with trustworthy source material.",
              "Watch for personal-data exposure, biased outputs, and fabricated citations.",
              "Keep a short record of the task, tool, prompt changes, and human checks.",
            ],
          },
        ],
      },
      {
        heading: "Prepare for an AI Fundamentals certificate",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "Study in short, repeatable sessions that fit around classes, work, and connectivity constraints. Review one concept, explain it in your own words, and practise applying it to an example. Before the assessment, revisit topics you found difficult and make sure you can distinguish machine learning from generative AI and describe safe prompt practices.",
            ],
          },
          {
            type: "paragraph",
            parts: [
              "SkillDuck learning is self-paced. A learner who passes the course assessment may request an optional verifiable SkillDuck certificate, subject to the certificate payment review and approval process. This course certificate is not a vendor-issued or government-accredited qualification.",
            ],
          },
        ],
      },
    ],
    relatedCourses: [{ slug: "ai-fundamentals", title: "AI Fundamentals" }],
    relatedGuides: [
      { slug: "azure-fundamentals-study-roadmap", title: "Azure Fundamentals Study Roadmap for Beginners" },
      { slug: "verify-online-certificates-and-showcase-them", title: "How Online Certificate Verification Works" },
    ],
  },
  {
    slug: "azure-fundamentals-study-roadmap",
    title: "Azure Fundamentals Study Roadmap for Beginners",
    description: "A practical Azure study roadmap for Pakistani beginners: learn cloud concepts, practise core services, and prepare for an assessment and certificate.",
    readingTime: "7 min read",
    takeaways: [
      "Build cloud vocabulary before memorizing service names.",
      "Practise identity, networking, storage, security, and cost scenarios.",
      "Use short study sessions and explain each concept in your own words.",
      "Treat a course certificate as evidence of learning, not as a vendor certification.",
    ],
    sections: [
      {
        heading: "Start with the cloud concepts",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "If cloud computing is new to you, begin with what it changes: how computing resources are provisioned, accessed, secured, and paid for. Learn the difference between infrastructure, platforms, and software delivered as services, then connect each model to a familiar example.",
            ],
          },
          {
            type: "list",
            items: [
              "Compare public, private, and hybrid cloud deployment models.",
              "Understand shared responsibility and why security duties vary by service.",
              "Relate scalability, availability, and consumption-based pricing to real workloads.",
            ],
          },
          {
            type: "paragraph",
            parts: [
              "A beginner-friendly ",
              { text: "Azure Fundamentals course", href: "/course/azure-fundamentals" },
              " can give you a structured route through foundational cloud services before you move into hands-on administration.",
            ],
          },
        ],
      },
      {
        heading: "Follow a four-week learning rhythm",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Week 1 — Core ideas", description: "Study cloud models, regions, availability, and the shared-responsibility model. Make a one-page glossary." },
              { title: "Week 2 — Common services", description: "Group compute, storage, networking, and database services by the problem each solves." },
              { title: "Week 3 — Security and governance", description: "Review identity, access control, monitoring, policy, and cost-management scenarios." },
              { title: "Week 4 — Recall and practise", description: "Use practice questions, revisit weak areas, and explain answers without looking at your notes." },
            ],
          },
          {
            type: "paragraph",
            parts: [
              "This is a flexible sample plan, not a required schedule. Learners in Pakistan can adapt it around university, work, load-shedding, or shared-device access by downloading notes where permitted and keeping study blocks short and consistent.",
            ],
          },
        ],
      },
      {
        heading: "Prepare for an assessment responsibly",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "Practise applying concepts instead of memorizing isolated definitions. For every service, ask what it does, when it fits, what security choices matter, and how its use affects cost. Before registering for any external vendor exam, check the current official exam objectives and requirements; a SkillDuck course or certificate is not a Microsoft-issued credential.",
            ],
          },
          {
            type: "list",
            items: [
              "Review a topic, close your notes, and summarize it from memory.",
              "Keep an error log that records why a practice answer was wrong.",
              "Revisit identity, networking, and pricing questions until you can explain the trade-offs.",
            ],
          },
        ],
      },
    ],
    relatedCourses: [{ slug: "azure-fundamentals", title: "Azure Fundamentals" }],
    relatedGuides: [
      { slug: "ai-fundamentals-study-roadmap-pakistan", title: "AI Fundamentals Study Roadmap for Beginners" },
      { slug: "verify-online-certificates-and-showcase-them", title: "How Online Certificate Verification Works" },
    ],
  },
  {
    slug: "build-reporting-dashboards-with-power-bi-and-excel",
    title: "Build Practical Reporting Dashboards with Power BI and Excel",
    description: "A step-by-step dashboard workflow for students and freelancers, from cleaning spreadsheet data to presenting useful Power BI insights.",
    readingTime: "8 min read",
    takeaways: [
      "Begin with a decision or question, not a chart type.",
      "Clean and validate spreadsheet data before building visuals.",
      "Use clear measures, restrained visuals, and a short written summary.",
      "Publish a portfolio-safe example with sample data and documented assumptions.",
    ],
    sections: [
      {
        heading: "1. Choose a question and a small dataset",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "A useful dashboard answers a specific question. For a student project, you might track assignment completion or survey responses; for a freelance sample, use synthetic sales or service data rather than a client's confidential records. Define the audience and the decision they need to make before opening a charting tool.",
            ],
          },
          {
            type: "list",
            items: [
              "Write one primary question and two or three supporting questions.",
              "Use consistent dates, category names, and numeric units.",
              "Remove personal or confidential information from portfolio examples.",
            ],
          },
          {
            type: "paragraph",
            parts: [
              "If you are starting with spreadsheets, the ",
              { text: "Excel Business Analytics course", href: "/course/excel-business-analytics" },
              " covers a practical foundation for organizing, analysing, and presenting tabular data.",
            ],
          },
        ],
      },
      {
        heading: "2. Clean and model the data",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Inspect", description: "Check missing values, duplicate rows, inconsistent labels, and unusual totals." },
              { title: "Transform", description: "Standardize field names and types, then separate lookup information from transaction rows where appropriate." },
              { title: "Validate", description: "Reconcile row counts and totals against the original source before drawing conclusions." },
              { title: "Document", description: "Record the source, date range, assumptions, and any exclusions in plain language." },
            ],
          },
        ],
      },
      {
        heading: "3. Build visuals that support a decision",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "In Power BI, connect the cleaned data, create a simple model, and define measures for the numbers that matter. Use a small set of visuals: a trend, a category comparison, and a few headline indicators are usually easier to scan than a crowded page. The ",
              { text: "Power BI Visualization course", href: "/course/power-bi-visualization" },
              " is a natural next step for practising data models, measures, and interactive reports.",
            ],
          },
          {
            type: "list",
            items: [
              "Give every chart a descriptive title and label units clearly.",
              "Use colour consistently and do not rely on colour alone to communicate status.",
              "Add filters only when they help users answer a real follow-up question.",
            ],
          },
        ],
      },
      {
        heading: "4. Present the result professionally",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "Finish with a short insight summary: what changed, what may explain it, and what should be checked next. For a student portfolio or freelance proposal, include screenshots or a shareable demo, a sanitized sample dataset, and a short methods note. Never imply that a practice dashboard represents real client results.",
            ],
          },
        ],
      },
    ],
    relatedCourses: [
      { slug: "power-bi-visualization", title: "Power BI Visualization" },
      { slug: "excel-business-analytics", title: "Excel Business Analytics" },
    ],
    relatedGuides: [
      { slug: "verify-online-certificates-and-showcase-them", title: "How Online Certificate Verification Works" },
      { slug: "ai-fundamentals-study-roadmap-pakistan", title: "AI Fundamentals Study Roadmap for Beginners" },
    ],
  },
  {
    slug: "verify-online-certificates-and-showcase-them",
    title: "How Online Certificate Verification Works—and How to Showcase Yours",
    description: "Learn what a verifiable online certificate proves, how to check its unique ID, and how to present a credential clearly on LinkedIn and your CV.",
    readingTime: "6 min read",
    takeaways: [
      "Check the issuer, learner name, course, issue details, and verification status.",
      "A course certificate is not automatically an accredited or vendor-issued certification.",
      "Add a credential to LinkedIn and your CV only after it has been issued.",
      "Use a public verification link so employers can confirm the credential.",
    ],
    sections: [
      {
        heading: "What does certificate verification mean?",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "A verifiable certificate includes a unique identifier or verification link that lets another person check whether the credential exists and matches its displayed details. On SkillDuck, completing the course assessment is required before requesting an optional certificate; payment submission and approval are also part of issuance. A verification page helps confirm the issued SkillDuck record, but it does not by itself prove identity beyond the information shown or guarantee a particular job outcome.",
            ],
          },
          {
            type: "paragraph",
            parts: [
              "Keep the distinction clear: a SkillDuck course certificate records completion under SkillDuck's assessment and issuance process. It is not the same as a government-accredited qualification or a certification issued by a software vendor.",
            ],
          },
        ],
      },
      {
        heading: "How to check a certificate",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Open the verification link", description: "Use the issuer's official verification route rather than relying only on an image or PDF." },
              { title: "Compare the details", description: "Check the learner name, course title, issuer, and certificate ID against the document you received." },
              { title: "Confirm the status", description: "Make sure the page indicates that the credential is valid and contact the issuer if details do not match." },
              { title: "Save the public link", description: "Keep the verification URL with your records so you can share it with an employer or client." },
            ],
          },
        ],
      },
      {
        heading: "Add the credential to LinkedIn and your CV",
        blocks: [
          {
            type: "paragraph",
            parts: [
              "On LinkedIn, use the Licenses & Certifications section and enter the exact credential name, SkillDuck as the issuing organization, the issue date, and the credential URL or ID where available. On a CV, list the same details in a concise certifications section and link the verification page. Describe the skills you practised separately from the credential name.",
            ],
          },
          {
            type: "list",
            items: [
              "Do not call a course certificate a professional license or vendor certification unless the issuer actually granted that status.",
              "Only publish a credential after issuance and use the exact title displayed by the issuer.",
              "Connect the credential to a project or work sample that demonstrates the skill.",
            ],
          },
          {
            type: "paragraph",
            parts: [
              "Build a portfolio around the work as well as the credential: a practical ",
              { text: "Power BI reporting course", href: "/course/power-bi-visualization" },
              " can help you create a dashboard sample, while ",
              { text: "Azure fundamentals study", href: "/course/azure-fundamentals" },
              " can support a cloud-learning project. Link only work you are permitted to share.",
            ],
          },
        ],
      },
    ],
    relatedCourses: [
      { slug: "power-bi-visualization", title: "Power BI Visualization" },
      { slug: "azure-fundamentals", title: "Azure Fundamentals" },
    ],
    relatedGuides: [
      { slug: "build-reporting-dashboards-with-power-bi-and-excel", title: "Build Practical Reporting Dashboards with Power BI and Excel" },
      { slug: "ai-fundamentals-study-roadmap-pakistan", title: "AI Fundamentals Study Roadmap for Beginners" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
