/** Extra copy for the two dedicated service pages (AI Adoption, Change Management). Shared fields come from SERVICES. */
export interface FeaturedServiceExtras {
  serviceId: string;
  eyebrow: string;
  heroCta: string;
  whatWeDoHeading: string;
  whatWeDoParagraphs: string[];
  whatWeDoPoints: string[];
  deliverablesHeading: string;
  deliverables: { title: string; description: string }[];
  frameworkEyebrow: string;
  frameworkHeading: string;
  frameworkIntro: string;
  stageOutputs: string[];
  impactEyebrow: string;
  impactHeading: string;
  impactText: string;
  academyText: string;
  closingHeading: string;
  closingText: string;
  seoTitle: string;
  seoDescription: string;
}

export const FEATURED_SERVICES: FeaturedServiceExtras[] = [
  {
    serviceId: 'service-ai',
    eyebrow: 'Service 07 of 08',
    heroCta: 'Book an AI Readiness Consultation',
    whatWeDoHeading: 'Start with your business challenge, not the technology.',
    whatWeDoParagraphs: [
      'We combine business analysis, process improvement, digital transformation and change support to help organisations move from AI interest to informed action. We work with your teams to assess business needs, data, current workflows and readiness before recommending a proportionate solution.',
      'Our focus is not on introducing AI for its own sake. It is on improving outcomes for your people, customers and organisation, while recognising where simpler process or technology changes may be more appropriate.',
    ],
    whatWeDoPoints: [
      'Understand where AI can create business value.',
      'Prioritise feasible use cases based on risk, benefit and readiness.',
      'Support practical adoption, testing and workforce capability.',
    ],
    deliverablesHeading: 'From readiness to responsible delivery.',
    deliverables: [
      { title: 'AI readiness assessment', description: 'Current state, gaps and opportunities.' },
      { title: 'Prioritised use case roadmap', description: 'Business value, feasibility and delivery priorities.' },
      { title: 'Pilot and adoption plan', description: 'Scope, safeguards, success measures and support.' },
      { title: 'Evaluation and improvement plan', description: 'Review evidence and identify next steps.' },
    ],
    frameworkEyebrow: 'Structured approach',
    frameworkHeading: 'The HTB AI Adoption Framework',
    frameworkIntro: 'Five practical stages to guide AI adoption from problem definition to lasting improvement.',
    stageOutputs: ['Readiness assessment', 'Use case priorities', 'Solution and pilot design', 'Implementation support', 'Benefits and improvement review'],
    impactEyebrow: 'Related impact · Internal transformation · Ongoing evaluation',
    impactHeading: 'AI adoption in practice.',
    impactText: 'HTB Consult is applying its own AI adoption principles through AI-assisted business analysis, product prototyping, training resource development and process documentation. The internal initiative illustrates tangible deliverables; quantitative performance outcomes are being evaluated.',
    academyText: 'Explore practical training in artificial intelligence, business improvement and professional development.',
    closingHeading: 'Make AI work for your organisation.',
    closingText: 'Let’s discuss your business priorities, current challenges and the opportunities for responsible adoption.',
    seoTitle: 'AI Adoption & Enablement Consultancy | HTB Consult',
    seoDescription: 'Assess AI readiness, prioritise practical use cases and adopt AI responsibly with HTB Consult. Business-led AI adoption from a Chesterfield consultancy serving organisations across the UK.',
  },
  {
    serviceId: 'service-change',
    eyebrow: 'Service 08 of 08',
    heroCta: 'Discuss Your Change Project',
    whatWeDoHeading: 'Successful change depends on people, not just technical delivery.',
    whatWeDoParagraphs: [
      'New systems and processes only deliver value when people understand them, trust them and use them. We help organisations understand how change affects their teams, plan how it will be introduced and build the capability to sustain it.',
      'Our work covers impact assessment, adoption planning and workforce capability building, and it connects to HTB Academy where training will help.',
    ],
    whatWeDoPoints: [
      'Assess how change affects roles, processes and teams.',
      'Plan engagement and communication around the people affected.',
      'Build the skills and habits that make new ways of working stick.',
    ],
    deliverablesHeading: 'Typical deliverables.',
    deliverables: [
      { title: 'Readiness and impact assessment', description: 'Who is affected, how, and how ready they are.' },
      { title: 'Stakeholder and communication plan', description: 'Who needs to know what, when and from whom.' },
      { title: 'Workforce development plan', description: 'The skills and support teams need.' },
      { title: 'Adoption and benefits review', description: 'Evidence of use, outcomes and next steps.' },
    ],
    frameworkEyebrow: 'Structured approach',
    frameworkHeading: 'A five-stage approach to change',
    frameworkIntro: 'Five practical stages that take change from understanding to lasting adoption.',
    stageOutputs: ['Readiness and impact assessment', 'Change and adoption plan', 'Stakeholder and communication plan', 'Training and support plan', 'Adoption and benefits review'],
    impactEyebrow: 'Related impact · Phased internal initiative',
    impactHeading: 'Change management in practice.',
    impactText: 'HTB Consult is transforming HTB Academy into a digital learning platform through a phased initiative. User acceptance testing and outcome measurement are still planned.',
    academyText: 'Explore practical training in process improvement, change management, leadership, digital transformation and AI adoption.',
    closingHeading: 'Ready to prepare your people for change?',
    closingText: 'Tell us about the change you are planning and who it will affect, and we can talk through practical next steps.',
    seoTitle: 'Change Management & Workforce Development | HTB Consult',
    seoDescription: 'Prepare people for change, plan adoption and build workforce capability with HTB Consult, in partnership with HTB Academy. Based in Chesterfield, serving organisations across the UK.',
  },
];
