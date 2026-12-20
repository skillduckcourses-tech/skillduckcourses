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
};

export const guides: Guide[] = [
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
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
