export interface Flashcard {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

export const flashcardsData: Flashcard[] = [
  // ───────────────────────────────
  // BASE QUESTIONS FROM QUESTIONNAIRE GUIDE
  // ───────────────────────────────
  {
    id: 1,
    question: "Tell me about yourself",
    answer: `My name is Kris, and I have over 15 years of experience in both Audit and Accountancy.
My expertise includes financial reporting, cash flow management, and operational control.
I’m skilled in managing purchase orders (POs), variations, and payment workflows with accuracy and accountability.
Proficient in advanced Excel functions and have worked with various financial systems throughout my career.`,
    category: "Personal",
  },
  {
    id: 2,
    question: "What are your strengths?",
    answer: `Strong attention to detail and accuracy.
Excellent time management and organizational skills.
Quick learner, especially with new systems and workflows.
Strong analytical and problem-solving mindset.
Proven ability to handle multiple priorities effectively.`,
    category: "Personal",
  },
  {
    id: 3,
    question: "What are your weaknesses?",
    answer: `I sometimes take extra time to ensure complete accuracy, but I’ve learned to balance this with efficiency.
I tend to be very hands-on, which can make delegation challenging, though I’ve improved through experience and trust-building with my team.`,
    category: "Personal",
  },
  {
    id: 4,
    question: "How would you handle the handover?",
    answer: `Understand how the current system is being used.
Ask questions about daily processes.
Familiarize myself with workflows and documentation.
Take detailed notes for smooth reference.
Transition smoothly without interruptions to operations.`,
    category: "Process",
  },
  {
    id: 5,
    question: "What makes an ERP system run well?",
    answer: `Clear processes and accurate, consistent data.
Strong controls, approvals, and accountability.
Regular data validation and proper documentation for every transaction.`,
    category: "ERP Principles",
  },
  {
    id: 6,
    question: "What systems have you used before?",
    answer: `Experienced with multiple accounting and audit software systems.
Core principles remain the same: clean data, proper approvals, and accurate reporting.
Confident in adapting quickly to any ERP platform once familiar with workflows.`,
    category: "Experience",
  },
  {
    id: 7,
    question: "How do you keep the cash flow up to date?",
    answer: `Record all approved POs, variations, and payments accurately and promptly.
Reconcile cash flow data regularly with finance updates.
Use my audit background to cross-check and verify figures consistently.`,
    category: "Finance",
  },
  {
    id: 8,
    question: "What if data doesn’t match between reports?",
    answer: `Investigate step by step to locate where the mismatch begins.
Compare reports and trace discrepancies back to their source.
Correct errors and document the findings clearly.
Maintain accuracy and consistency across all documentation.`,
    category: "Problem Solving",
  },
  {
    id: 9,
    question: "How do you manage DocuSign and approvals?",
    answer: `Monitor all approvals daily.
Ensure each document is routed to the correct approver.
Follow up politely and promptly when needed.
Emphasize documentation accuracy and timely submission.`,
    category: "Process",
  },
  {
    id: 10,
    question: "How do you balance your company’s side and the client’s needs?",
    answer: `If chosen as the secondee for this role, my focus will be 100% dedicated to MAF to ensure full alignment with client goals and expectations.`,
    category: "Situational",
  },
  {
    id: 11,
    question: "How do you explain system problems to others?",
    answer: `Focus on facts — what went wrong, why it matters, and how to fix it.
Avoid overly technical terms for clarity.
Communicate solutions simply and collaboratively.`,
    category: "Communication",
  },
  {
    id: 12,
    question: "Tell us about a time you solved an issue.",
    answer: `Bank issue: Clearly communicated the error, followed up when action was delayed.
Documentation inconsistency: Identified invoices that didn’t match POs, coordinated with teams, and corrected records.`,
    category: "Problem Solving",
  },
  {
    id: 13,
    question: "How do you manage many requests at once?",
    answer: `Use prioritization based on urgency and importance.
Maintain clear communication with the team.
Leverage multitasking skills and attention to detail to manage high workloads effectively.`,
    category: "Time Management",
  },
  {
    id: 14,
    question: "Why do you want this role?",
    answer: `This role aligns with my strengths in financial systems, process control, and reporting accuracy.
I’m motivated to contribute my experience to support operational excellence and reliable reporting.`,
    category: "Motivation",
  },
  {
    id: 15,
    question: "When can you start?",
    answer: `I’m ready to start as soon as the handover is scheduled.`,
    category: "Logistics",
  },

  // ───────────────────────────────
  // ERP SPECIALIST QUESTIONS (TECHNICAL, PROCESS, SITUATIONAL)
  // ───────────────────────────────
  {
    id: 16,
    question: "What modules have you worked with in Oracle ERP?",
    answer: "I have worked across General Ledger, Accounts Payable, Accounts Receivable, Fixed Assets, and Cash Management. I also have experience with Procurement and Budget Control modules for financial reporting and audit purposes.",
    category: "ERP Technical",
  },
  {
    id: 17,
    question: "Explain the flow of data between Oracle modules in a typical accounting process.",
    answer: "Transactions originate in sub-ledgers like AP or AR and are transferred to the General Ledger via journal imports. GL consolidates and posts entries for financial reporting, ensuring each transaction maintains audit traceability.",
    category: "ERP Technical",
  },
  {
    id: 18,
    question: "What is the difference between Oracle E-Business Suite (EBS) and Oracle Fusion Cloud?",
    answer: "EBS is on-premise and customizable through forms and workflows, while Fusion Cloud is SaaS-based with stronger automation, modern UI, and integrated analytics. Fusion requires less manual maintenance and offers better scalability.",
    category: "ERP Technical",
  },
  {
    id: 19,
    question: "What is the role of the Chart of Accounts in Oracle ERP?",
    answer: "The Chart of Accounts defines the financial structure — segments like company, cost center, account, product — enabling accurate financial categorization and reporting across modules.",
    category: "ERP Technical",
  },
  {
    id: 20,
    question: "How do you handle multi-currency transactions in Oracle ERP?",
    answer: "Oracle automatically revalues foreign currency balances during month-end using exchange rate tables. I ensure rates are up-to-date, and gain/loss accounts are configured properly for reporting accuracy.",
    category: "ERP Technical",
  },
  {
    id: 21,
    question: "How do you ensure data accuracy in the General Ledger?",
    answer: "Through reconciliation between sub-ledgers and GL, reviewing suspense accounts, and running trial balances before posting. I also implement validation rules and auto-reversal of accruals.",
    category: "Accounting",
  },
  {
    id: 22,
    question: "How do you manage access controls in Oracle ERP?",
    answer: "Using Role-Based Access Control (RBAC), where responsibilities define module access. I ensure segregation of duties and periodically review user access against compliance policies.",
    category: "Compliance",
  },
  {
    id: 23,
    question: "Explain how Oracle ERP integrates with external systems.",
    answer: "Integration typically happens through APIs, web services, or flat-file interfaces. For example, payroll or banking systems exchange data with Oracle via secure SFTP or REST integrations.",
    category: "ERP Integration",
  },
  {
    id: 24,
    question: "Explain your approach to month-end and year-end closing in Oracle ERP.",
    answer: "I follow structured checklists — ensure sub-ledgers are closed, reconcile intercompany and bank accounts, verify unposted journals, and lock periods once all reports are validated.",
    category: "Process",
  },
  {
    id: 25,
    question: "What steps do you take when reconciling Accounts Payable to GL?",
    answer: "Run the AP to GL reconciliation report, identify unmatched invoices, and review clearing accounts. Resolve any timing differences or data import errors before closing.",
    category: "Accounting",
  },
  {
    id: 26,
    question: "How do you configure approval hierarchies for POs or invoices?",
    answer: "Use Oracle’s AME (Approval Management Engine) to define multi-level approval rules based on amount, department, or cost center. This ensures transparency and control.",
    category: "Process",
  },
  {
    id: 27,
    question: "What is the role of key flexfields and descriptive flexfields?",
    answer: "Flexfields enable customization — Key Flexfields define accounting structures, while Descriptive Flexfields capture additional attributes without coding changes.",
    category: "ERP Technical",
  },
  {
    id: 28,
    question: "What steps do you follow when an automated journal import fails?",
    answer: "Review the log file, identify error lines, fix invalid account codes or data, and re-upload. Validate after re-importing to confirm successful posting.",
    category: "Troubleshooting",
  },
  {
    id: 29,
    question: "A colleague entered wrong exchange rates for a week — how do you fix it?",
    answer: "Reverse affected transactions, update the rate tables, and reprocess journals. Communicate corrections to reporting teams to ensure consistent financials.",
    category: "Situational",
  },
  {
    id: 30,
    question: "How do you handle mismatched PO and invoice data?",
    answer: "Check the 3-way match between PO, receipt, and invoice. Resolve discrepancies in quantities, prices, or taxes before approval.",
    category: "Troubleshooting",
  },
  {
    id: 31,
    question: "How do you ensure compliance with IFRS and audit standards in ERP?",
    answer: "Ensure all entries have audit trails, approval levels, and documentation. Maintain standardized templates and audit-ready reports.",
    category: "Compliance",
  },
  {
    id: 32,
    question: "Describe a time you improved a financial process.",
    answer: "I automated reconciliation reports between GL and sub-ledgers, reducing manual work and closing time by 30%. Introduced validations to flag inconsistencies early.",
    category: "Process Improvement",
  },
  {
    id: 33,
    question: "How do you handle duplicate vendor records?",
    answer: "Run vendor merge programs, retain the active vendor, and update references in AP. Implement validation rules to prevent duplicates going forward.",
    category: "Data Management",
  },
  {
    id: 34,
    question: "What reporting tools have you used with Oracle ERP?",
    answer: "Oracle BI Publisher, Smart View, FSG Reports, OTBI, and Discoverer for custom analytics and dashboards.",
    category: "Reporting",
  },
  {
    id: 35,
    question: "How do you validate financial reports for accuracy?",
    answer: "Cross-verify totals with GL balances, reconcile with sub-ledgers, and confirm parameter filters are consistent with period definitions.",
    category: "Reporting",
  },
  {
    id: 36,
    question: "What KPIs would you track in an ERP financial system?",
    answer: "Days Payable Outstanding (DPO), Days Sales Outstanding (DSO), Budget Variance, and System Reconciliation Accuracy.",
    category: "Analytics",
  },
  {
    id: 37,
    question: "How do you prevent unauthorized changes to GL data?",
    answer: "Restrict journal sources, lock periods post-close, and limit manual journals to approved users only.",
    category: "Compliance",
  },
  {
    id: 38,
    question: "How do you train end-users on ERP systems?",
    answer: "Develop role-based guides and conduct live training sessions. Encourage hands-on testing with sandbox environments to build confidence.",
    category: "Leadership",
  },
  {
    id: 39,
    question: "How do you collaborate with IT teams on ERP issues?",
    answer: "Maintain clear ticket documentation, describe issues with replication steps, and participate in root-cause discussions for long-term fixes.",
    category: "Collaboration",
  },
  {
    id: 40,
    question: "What’s your approach to documenting ERP processes?",
    answer: "Maintain SOPs for each module, include screenshots, workflows, and version control to ensure consistency and clarity.",
    category: "Process",
  },
  {
    id: 41,
    question: "How do you ensure business continuity during ERP downtime?",
    answer: "Have offline contingency procedures and communicate downtime schedules early. Work with IT to plan system recovery timelines.",
    category: "Risk Management",
  },
  {
    id: 42,
    question: "How do you evaluate the ROI of ERP enhancements?",
    answer: "Compare pre- and post-change process efficiency, error rate reduction, and impact on reporting accuracy or cycle time.",
    category: "Strategy",
  },
  {
    id: 43,
    question: "How do you align ERP configurations with organizational policies?",
    answer: "Engage stakeholders, map policy rules into workflow logic, and test with control groups before rollout.",
    category: "Governance",
  },
  {
    id: 44,
    question: "What trends in ERP systems are you most excited about?",
    answer: "AI-driven reconciliation, predictive cash flow analytics, and chat-based query interfaces for finance teams.",
    category: "Innovation",
  },
  {
    id: 45,
    question: "If given full control of an ERP upgrade, what would you focus on?",
    answer: "Data quality, training, simplified approval flows, and enhanced dashboards for real-time decision-making.",
    category: "Leadership",
  },
  {
    id: 46,
    question: "How do you monitor audit logs and exception reports?",
    answer: "Review audit logs periodically for unusual patterns, and use exception reports to flag anomalies like duplicate payments or unusual journal entries.",
    category: "Compliance",
  },
  {
    id: 47,
    question: "How do you manage sensitive vendor and payroll data securely?",
    answer: "Use role-based permissions, encrypted data storage, and restricted views. Ensure compliance with data protection laws like GDPR.",
    category: "Security",
  },
  {
    id: 48,
    question: "How do you perform a financial consolidation in Oracle ERP?",
    answer: "Use Oracle Hyperion or Consolidation modules to merge multiple entities’ trial balances. Apply eliminations, currency translations, and validate before publishing reports.",
    category: "Finance",
  },
  {
    id: 49,
    question: "How do you handle slow approval processes causing payment delays?",
    answer: "Review approval hierarchy for bottlenecks, propose delegation rules, and automate reminders through AME notifications to ensure timely actions.",
    category: "Process",
  },
  {
    id: 50,
    question: "What’s your process for system migration or upgrade testing?",
    answer: "Run test scripts covering data migration, module validation, and report comparison between old and new systems. Conduct UAT with finance users.",
    category: "ERP Implementation",
  },
  {
    id: 51,
    question: "How do you manage audit requirements using Oracle ERP?",
    answer: "Enable audit trails, restrict direct data edits, and use seeded audit reports to ensure compliance and transparency.",
    category: "Compliance",
  },
  {
    id: 52,
    question: "What’s your approach to continuous process improvement in ERP?",
    answer: "Analyze transaction logs and user feedback, identify repetitive manual steps, and automate them through workflows or reports.",
    category: "Process Improvement",
  },
  {
    id: 53,
    question: "What are key internal controls for financial systems?",
    answer: "Segregation of duties, approval workflows, periodic reconciliations, access reviews, and audit logging of transactions.",
    category: "Internal Controls",
  },
  {
    id: 54,
    question: "How do you troubleshoot performance issues in Oracle ERP?",
    answer: "Check concurrent program logs, AWR reports, and long-running SQL queries. Collaborate with DBAs to optimize performance.",
    category: "Troubleshooting",
  },
  {
    id: 55,
    question: "How do you track budget vs. actual performance in Oracle?",
    answer: "Budgets are uploaded to GL and tracked through BI Publisher or FSG reports. Variances are analyzed monthly for decision-making.",
    category: "Reporting",
  },
  {
    id: 56,
    question: "Explain your process for handling intercompany transactions.",
    answer: "Oracle automates intercompany balancing. I ensure accounts are mapped correctly and reconciled at consolidation level.",
    category: "Finance",
  },
  {
    id: 57,
    question: "Describe how you communicate ERP system issues to non-technical users.",
    answer: "I translate technical errors into business impact, focusing on solutions and next steps, avoiding unnecessary jargon.",
    category: "Communication",
  },
  {
    id: 58,
    question: "How do you balance accuracy and efficiency in ERP data entry?",
    answer: "By designing validation rules, using templates, and prioritizing high-value data while automating repetitive inputs.",
    category: "Process",
  },
  {
    id: 59,
    question: "How do you manage multiple ERP projects or requests simultaneously?",
    answer: "Prioritize based on business impact and deadlines, delegate effectively, and communicate progress transparently with stakeholders.",
    category: "Leadership",
  },
  {
    id: 60,
    question: "What’s your approach to vendor payment automation?",
    answer: "Set up scheduled payments, integrate with banking APIs, and ensure proper approval workflows before execution.",
    category: "Process",
  },
  {
    id: 61,
    question: "How do you validate imported data after migration?",
    answer: "Reconcile key balances, sample-check records, and compare historical vs. migrated data to ensure completeness.",
    category: "ERP Implementation",
  },
  {
    id: 62,
    question: "What do you do when a journal batch fails to post?",
    answer: "Check validation logs, correct data issues like missing accounts or unbalanced entries, and retry posting after verification.",
    category: "Troubleshooting",
  },
  {
    id: 63,
    question: "How do you collaborate with auditors using ERP data?",
    answer: "Provide controlled read-only access, prepare supporting reports, and explain key process flows and reconciliations.",
    category: "Audit",
  },
  {
    id: 64,
    question: "How do you ensure Oracle ERP aligns with company policies?",
    answer: "Configure workflows and validations to enforce policy compliance and run periodic system audits for adherence.",
    category: "Governance",
  },
  {
    id: 65,
    question: "What motivates you to specialize in ERP systems?",
    answer: "The balance of technical and financial problem-solving — optimizing systems to improve accuracy, efficiency, and decision-making.",
    category: "Motivation",
  },
];
