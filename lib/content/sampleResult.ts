// Sample individual report, verbatim from docs/calmtree/CONTENT.md §3.13 "Sample result".

export const SAMPLE_RESULT = {
  intro:
    'A sample report: a real assessment scored by the same engine your answers go through. Only the answers are invented: nobody actually took this.',
  eyebrow: 'SAMPLE RESULT · BURNOUT RISK CHECK',
  title: 'Your Personal Insights',
  body: 'A snapshot of your thinking, emotional and behavioural patterns, with practical ways to build greater clarity and growth.',
  profileLabel: 'YOUR REFLECTION PROFILE',
  profileName: 'Overloaded Achiever',
  area: 'Emotional Strength',
  score: { value: 30, outOf: 50, label: '30 out of 50' },
  inShort:
    'Your answers describe someone still delivering while running short on what makes delivering sustainable. Recovery is not keeping up with demand, and the effort each day asks of you is rising. This is not a judgement about how capable you are. It is the pattern that usually comes before people start describing themselves as burnt out, and it is considerably easier to change now than later.',
  dimensionsNote:
    'Each bar is one part of Burnout Risk Check, scored only from the questions that belong to it. On this assessment the lower end is the healthier one, so a fuller bar is where the pressure sat.',
  dimensions: [
    { name: 'Recovery', percent: 50 },
    { name: 'Energy', percent: 50 },
    { name: 'Exhaustion', percent: 50 },
    { name: 'Detachment', percent: 50 },
    { name: 'Engagement', percent: 50 },
    { name: 'Self-pressure', percent: 50 },
    { name: 'Efficacy', percent: 50 },
    { name: 'Sustainability', percent: 50 },
    { name: 'Emotional Load', percent: 50 },
  ],
  dimensionsFootnote: 'Your answers sat at much the same level across all of these.',
  focusQuestions: [
    'What are you protecting by holding this pace, and who else actually believes it needs protecting?',
    'What would you say to someone you care about if they described this month to you?',
  ],
  actions: [
    {
      when: 'TODAY',
      text: 'Name one thing you will not do this week, and tell whoever needs to know. Removing something is the action that reliably works at this point; adding a technique on top usually is not.',
    },
    {
      when: 'THIS WEEK',
      text: 'For four days, note when your energy actually drops. Most people are wrong about where the cost is coming from, and the wrong thing gets protected as a result.',
    },
    {
      when: 'THIS MONTH',
      text: 'Have one conversation about your load with the person who can change it. Not a complaint: a specific request with a number in it.',
    },
  ],
  meaning:
    'Overloaded Achiever is band II of IV, counted from the harder end, where IV is the steadiest. On this assessment the lower end is the healthier one.',
  checkAgain: [
    'Check again in four weeks, after you have changed something. Retaking without a change measures the same month twice.',
    'A retake is compared against your own earlier result on this assessment, never against anyone else.',
  ],
  related: {
    note: 'Other ways into the same part of life.',
    items: [
      { name: 'Stress Level Check', slug: 'stress-level-check' },
      { name: 'Work-Life Harmony Check', slug: 'work-life-harmony' },
      { name: 'Screen Dependency Score', slug: 'screen-dependency' },
    ],
  },
  support:
    'Getting support: If this has been going on for months, or if it is showing up in your sleep, your body or your relationships, speaking to a doctor or a mental health professional is the appropriate next step rather than an overreaction.',
  recommended: {
    title: 'Recommended for You',
    note: 'Continue your growth journey with these curated resources.',
    items: [
      'Article: How Your Mind Handles Stress',
      'Article: Understanding Your Emotions Without Judging Them',
      'Guide: Our approach',
    ],
  },
  educational:
    'Educational Use Only: This assessment is for self-reflection and personal development. It is not a clinical, diagnostic or treatment tool and does not replace professional advice.',
  measured: [
    {
      heading: 'WHAT IT SET OUT TO MEASURE',
      text: 'Helps users reflect on emotional exhaustion, detachment, recovery and whether their current pace feels sustainable.',
    },
    {
      heading: 'WHERE THE NUMBER CAME FROM',
      text: 'Answers are scored on a fixed scale and added up. This sample answered the middle option on every question, which came to 30 out of 50 and fell in the Overloaded Achiever band. You answered 10 of 10 questions.',
    },
    {
      heading: 'WHO ANSWERED',
      text: 'You did. This is a self-assessment: it records how you saw things on the day you answered, not an observation of you by anyone else.',
    },
    {
      heading: 'WHAT CAN MOVE IT',
      text: 'Answers of this kind shift with the week you are having, with how generously you are reading yourself that day, and with where you were when you answered. A different score a month from now is as likely to mean something changed as it is to mean the first one was wrong, which is why a retake is worth more after 30 days than after a few.',
    },
    {
      heading: 'WHERE THE WORDS CAME FROM',
      text: "The interpretation and guidance above come from Calmtree's reviewed result library, which is versioned and published per assessment rather than edited in place.",
    },
    {
      heading: 'WHAT IT IS NOT',
      text: 'Not a diagnosis, not a clinical screen, and not a measure of anyone but you. Psychology education — not medical or counselling advice.',
    },
  ],
} as const
