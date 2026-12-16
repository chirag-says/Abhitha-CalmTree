// FAQ accordions, verbatim from docs/calmtree/CONTENT.md §3.19 "FAQ".

export type FaqItem = { question: string; answer: string }
export type FaqGroup = { title: string; items: readonly FaqItem[] }

export const FAQ_GROUPS: readonly FaqGroup[] = [
  {
    title: 'For individuals',
    items: [
      {
        question: 'Is a Calmtree result a diagnosis?',
        answer:
          'No. Every assessment is an educational self-reflection tool. A result reflects the answers you gave on one day and is a prompt for reflection, not a clinical finding. If something you read worries you, please speak to a qualified professional.',
      },
      {
        question: 'How long does an assessment take?',
        answer: 'Three to five minutes. Most have ten questions about everyday situations.',
      },
      {
        question: 'What is free?',
        answer:
          '10 assessments are free from start to finish, one in each area of life, with no card and no account needed.',
      },
      {
        question: 'How does paying work?',
        answer:
          'You unlock an area of life, not a single assessment: every paid assessment in it for 12 months, from ₹1,999 plus GST at 18%, added at checkout. Nothing renews by itself. See pricing.',
      },
      {
        question: 'Can I retake an assessment?',
        answer:
          'Yes. We suggest leaving about a month, so the comparison is against a real gap in time rather than the same week twice. Each result is kept so you can compare.',
      },
    ],
  },
  {
    title: 'For organisations',
    items: [
      {
        question: 'What does the annual programme include?',
        answer:
          'Four survey rounds a year: a Foundation Scan across ten workplace dimensions, a Progress Pulse, a Focused Deep Dive into one area you choose, and an Annual Review Pulse, with reports and an action tracker throughout. The workplace guide walks through the year.',
      },
      {
        question: "Can we see an individual employee's answers?",
        answer:
          'No. Results are shown only for groups of at least 7 people who responded; smaller groups are combined with others rather than shown. No individual answer, score or comment ever reaches an employer.',
      },
      {
        question: 'Are the surveys anonymous?',
        answer:
          'They are confidential. Each employee gets a secure personal link so we can stop duplicate responses and send reminders, but their answers are stored separately from who they are, and the organisation only ever sees group results.',
      },
      {
        question: 'What happens to written comments?',
        answer:
          'A person at Calmtree reads each one, removes anything that could identify someone, and groups them into themes. Only themes are shared, and only for groups large enough to report.',
      },
      {
        question: 'Can results be used for decisions about individuals?',
        answer:
          'No. Findings describe groups and conditions at work. They must not be used for hiring, pay, promotion or any decision about one person.',
      },
      {
        question: 'What does it cost?',
        answer:
          'One rate per employee for the year, on a plan set by your headcount, with a Custom Solution for larger organisations. Prices exclude GST. See plans and pricing or book a demo.',
      },
    ],
  },
  {
    title: 'Privacy and your data',
    items: [
      {
        question: 'Who can see my individual results?',
        answer:
          'Only you. If your employer sent you an assessment, they see group findings and never your answers.',
      },
      {
        question: 'How long is data kept?',
        answer:
          "Your own results are kept until you delete them or close your account. Workplace survey answers are kept 24 months, or until the organisation's account closes, then deleted automatically.",
      },
      {
        question: 'How do I download or delete my data?',
        answer:
          'Signed in, open Your data: you can download everything, delete a result, choose which emails you get, or delete your account. The data rights page explains the rest.',
      },
    ],
  },
] as const
