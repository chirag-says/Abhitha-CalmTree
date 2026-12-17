// The assessment library, verbatim from docs/calmtree/CONTENT.md §4e "All 100 assessments".
// Order follows the document: area by area, the free assessment first in each.

import type { AreaKey } from './areas'

export type Assessment = {
  slug: string
  name: string
  /** The question or one-line read shown under the name. */
  tagline: string
  description: string
  area: AreaKey
  free: boolean
}

/** calmtree.in /pricing (CONTENT.md §3.6): one paid assessment, and every assessment in one area. GST extra on both. */
export const PRICE = { single: '₹299', bundle: '₹1,999' } as const

export const ASSESSMENTS: readonly Assessment[] = [
  // Emotional Strength (10)
  {
    slug: 'burnout-risk-check',
    name: 'Burnout Risk Check',
    tagline: 'How close to burnout are you?',
    description:
      'A quick, situational self-check on your burnout risk. Ten honest questions, instant results, completely private.',
    area: 'emotional-strength',
    free: true,
  },
  {
    slug: 'stress-level-check',
    name: 'Stress Level Check',
    tagline: 'How much stress are you carrying?',
    description:
      'A quick self-check on your current stress patterns. Ten honest questions, instant results, completely private.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'work-life-harmony',
    name: 'Work-Life Harmony Check',
    tagline: 'Is your work-life balance sustainable?',
    description:
      'Assess your boundaries, mental detachment, recovery and role flexibility. Ten honest questions, instant results, completely private.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'screen-dependency',
    name: 'Screen Dependency Score',
    tagline: 'How dependent are you on screens?',
    description:
      'Reflect on automatic checking, loss of control and interference with attention or relationships. Ten honest questions, instant results.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'workload-recovery-capacity',
    name: 'Workload Recovery Capacity',
    tagline: 'Can you recover between demanding periods?',
    description:
      'Measure whether your energy and concentration return adequately between demanding work periods.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'meeting-fatigue-check',
    name: 'Meeting Fatigue Check',
    tagline: 'Are meetings draining your energy?',
    description: 'Measure cognitive, social and schedule-related fatigue created by meetings.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'workplace-interruption-sensitivity',
    name: 'Workplace Interruption Sensitivity',
    tagline: 'How sensitive are you to interruptions?',
    description: 'Measure how strongly messages, requests and task-switching affect your concentration.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'after-work-detachment',
    name: 'After-Work Detachment Check',
    tagline: 'Can you switch off after work?',
    description:
      'Measure your ability to mentally disengage from work and re-enter personal life after working hours.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'workplace-emotional-load',
    name: 'Workplace Emotional Load Check',
    tagline: 'How heavy is your emotional load at work?',
    description: 'Measure the emotional effort of managing reactions, supporting others and carrying tension.',
    area: 'emotional-strength',
    free: false,
  },
  {
    slug: 'change-fatigue',
    name: 'Change Fatigue Assessment',
    tagline: 'Is constant change wearing you down?',
    description: 'Measure depletion, cynicism and reduced engagement from repeated workplace change.',
    area: 'emotional-strength',
    free: false,
  },

  // Self-Awareness (10)
  {
    slug: 'confidence-quotient',
    name: 'Confidence Quotient',
    tagline: 'How strong is your self-confidence?',
    description:
      'Explore your self-belief, willingness to act and comfort expressing your needs. Ten honest questions, instant results, completely private.',
    area: 'self-awareness',
    free: true,
  },
  {
    slug: 'emotional-intelligence',
    name: 'Emotional Intelligence Snapshot',
    tagline: 'How well do you read and manage emotions?',
    description:
      'Explore your emotional awareness, regulation, empathy and expression. Ten honest questions, instant results, completely private.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'personality-compass',
    name: 'Personality Compass',
    tagline: 'What drives your everyday preferences?',
    description:
      'Map your social energy, structure preference, decision style and adaptability. Ten honest questions, instant results, completely private.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'communication-style',
    name: 'Communication Style Profile',
    tagline: 'How do you naturally communicate?',
    description:
      'Identify your communication pattern when sharing ideas, giving feedback and handling disagreement. Ten situational questions, instant private results.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'learning-style',
    name: 'Learning Style Preferences',
    tagline: 'How do you learn best?',
    description:
      'Discover the learning formats you naturally prefer while encouraging a flexible, mixed-method approach. Ten situational questions, instant private results.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'happiness-blueprint',
    name: 'Happiness Blueprint',
    tagline: 'What supports your everyday wellbeing?',
    description:
      'Explore the four foundations of wellbeing: connection, engagement, meaning and recovery. Ten honest questions, instant results.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'workplace-personality-style',
    name: 'Workplace Personality Style',
    tagline: "What's your natural working style?",
    description:
      'Discover your most natural approach to tasks, people and execution at work. Ten situational questions, instant private results.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'social-energy-at-work',
    name: 'Social Energy at Work Check',
    tagline: 'Does interaction energise or drain you?',
    description:
      'Discover whether workplace interaction energises you, requires recovery or works best in a balanced pattern.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'structure-vs-flexibility',
    name: 'Structure vs Flexibility Preference',
    tagline: 'Do you prefer plans or freedom?',
    description: 'Measure your preference for structure and plans versus autonomy and experimentation.',
    area: 'self-awareness',
    free: false,
  },
  {
    slug: 'detail-vs-big-picture',
    name: 'Detail vs Big-Picture Orientation',
    tagline: 'Where does your attention naturally go?',
    description:
      'Identify whether you naturally focus on accuracy, systems, strategic direction or translating between levels.',
    area: 'self-awareness',
    free: false,
  },

  // Workplace (10)
  {
    slug: 'career-satisfaction',
    name: 'Career Satisfaction Index',
    tagline: 'How aligned is your career with your values?',
    description:
      'Measure alignment between your work, strengths, growth and personal meaning. Ten honest questions, instant results.',
    area: 'workplace',
    free: true,
  },
  {
    slug: 'team-player-index',
    name: 'Team Player Index',
    tagline: 'How effective are you as a team player?',
    description:
      'Reflect on your reliability, collaboration, openness and conflict behaviour. Ten honest questions, instant results.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'risk-taking-at-work',
    name: 'Risk-Taking at Work Profile',
    tagline: 'How do you handle risk at work?',
    description:
      'Identify how you balance opportunity, uncertainty, evidence and downside when making work decisions.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'workplace-assertiveness-style',
    name: 'Workplace Assertiveness Style',
    tagline: 'How assertive are you at work?',
    description: 'Discover how you express opinions, requests, boundaries and disagreement at work.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'control-orientation',
    name: 'Control Orientation Assessment',
    tagline: 'How do you relate to control at work?',
    description:
      'Explore whether you respond to outcomes through personal agency, shared thinking, adaptation or increased control.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'recognition-need-at-work',
    name: 'Recognition Need at Work',
    tagline: 'What kind of recognition motivates you?',
    description:
      'Identify the form of recognition that most strongly supports your motivation and perceived value at work.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'independence-vs-collaboration',
    name: 'Independence vs Collaboration Profile',
    tagline: 'Do you work best alone or with others?',
    description:
      'Discover how you prefer to divide thinking, ownership and execution between individual and group work.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'workplace-adaptability-style',
    name: 'Workplace Adaptability Style',
    tagline: 'How well do you adapt to change at work?',
    description: 'Measure your comfort with changing priorities, unfamiliar methods and uncertainty at work.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'workplace-stress-trigger-map',
    name: 'Workplace Stress Trigger Map',
    tagline: 'What triggers your workplace stress?',
    description:
      'Identify the work condition most likely to activate your stress: workload, uncertainty, relationships, control or evaluation.',
    area: 'workplace',
    free: false,
  },
  {
    slug: 'unclear-role-stress',
    name: 'Unclear Role Stress Assessment',
    tagline: 'Is role ambiguity causing you stress?',
    description: 'Measure stress from uncertain priorities, conflicting expectations and unclear authority.',
    area: 'workplace',
    free: false,
  },

  // Relationships (11)
  {
    slug: 'relationship-health',
    name: 'Relationship Health Check',
    tagline: 'How healthy is your closest relationship?',
    description:
      'Reflect on communication, trust, emotional safety and reciprocity. Ten honest questions, instant results, completely private.',
    area: 'relationships',
    free: true,
  },
  {
    slug: 'relationship-communication-pattern',
    name: 'Relationship Communication Pattern',
    tagline: 'How well do you communicate in your closest relationship?',
    description:
      'Measure openness, clarity, emotional tone and repair behaviour in your closest relationship.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'emotional-needs-awareness',
    name: 'Emotional Needs Awareness',
    tagline: 'How well do you understand your emotional needs?',
    description:
      'Explore your awareness of emotional needs, comfort expressing them and ability to respond to others.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'closeness-personal-space',
    name: 'Closeness and Personal Space Preference',
    tagline: 'How do you balance closeness and independence?',
    description:
      'Measure your comfort with intimacy, need for personal space and ability to negotiate closeness.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'conflict-response-pattern',
    name: 'Conflict Response Pattern',
    tagline: 'How do you handle conflict in relationships?',
    description:
      'Measure your typical responses to relationship conflict: avoidance, escalation, repair and resolution.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'trust-vulnerability-readiness',
    name: 'Trust and Vulnerability Readiness',
    tagline: 'How comfortable are you being vulnerable?',
    description: 'Measure your willingness to be seen, share uncertainty and tolerate emotional exposure.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'relationship-expectations-check',
    name: 'Relationship Expectations Check',
    tagline: 'Are your relationship expectations realistic?',
    description: 'Measure awareness, realism and flexibility of expectations in your closest relationship.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'appreciation-expression-style',
    name: 'Appreciation Expression Style',
    tagline: 'How well do you express appreciation?',
    description:
      'Measure how naturally you communicate appreciation and positive recognition in close relationships.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'boundary-balance-relationships',
    name: 'Boundary Balance in Relationships',
    tagline: 'How healthy are your relationship boundaries?',
    description:
      'Measure clarity, communication and maintenance of personal boundaries while staying connected.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'difficult-conversation-readiness',
    name: 'Difficult Conversation Readiness',
    tagline: 'Can you handle tough conversations?',
    description:
      'Measure your willingness, preparation and emotional regulation for conversations that carry emotional risk.',
    area: 'relationships',
    free: false,
  },
  {
    slug: 'repair-after-conflict',
    name: 'Repair After Conflict Capacity',
    tagline: 'How well do you repair after conflict?',
    description: 'Measure your ability to reconnect, take responsibility and rebuild trust after a conflict.',
    area: 'relationships',
    free: false,
  },

  // Leadership (9)
  {
    slug: 'entrepreneur-resilience',
    name: 'Entrepreneur Resilience Index',
    tagline: 'How resilient are you as a founder?',
    description:
      'Explore how you respond to uncertainty, setbacks and prolonged effort. Ten honest questions, instant results, completely private.',
    area: 'leadership',
    free: true,
  },
  {
    slug: 'leadership-dna',
    name: 'Leadership DNA Assessment',
    tagline: 'What kind of leader are you?',
    description:
      'Discover your leadership style across personal example, management discipline, relational influence and vision building.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'deadline-pressure-response',
    name: 'Deadline Pressure Response Check',
    tagline: 'How do you respond to deadlines?',
    description: 'Discover your typical behavioural pattern as deadlines approach and pressure increases.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'pressure-decision-style',
    name: 'Pressure Decision Style',
    tagline: 'How do you decide under pressure?',
    description: 'Identify your decision pattern when time is limited and consequences matter.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'natural-leadership-orientation',
    name: 'Natural Leadership Orientation',
    tagline: 'What is your natural leadership style?',
    description: 'Identify the leadership contribution you most naturally use in teams and projects.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'feedback-response-style',
    name: 'Feedback Response Style',
    tagline: 'How do you respond to feedback?',
    description: 'Identify your default response when receiving evaluative, critical or corrective feedback.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'team-trust-style',
    name: 'Team Trust Style',
    tagline: 'How do you build and evaluate trust?',
    description: 'Identify how you build, evaluate and extend trust in teams and work relationships.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'psychological-safety-check',
    name: 'Psychological Safety Experience Check',
    tagline: 'Does your team feel safe for honest communication?',
    description: 'Measure how safe it feels to speak up, ask questions, admit mistakes and offer dissent.',
    area: 'leadership',
    free: false,
  },
  {
    slug: 'workplace-influence-style',
    name: 'Workplace Influence Style',
    tagline: 'How do you influence others at work?',
    description: 'Identify the influence method you most naturally use when formal authority is absent.',
    area: 'leadership',
    free: false,
  },

  // Founders (10)
  {
    slug: 'founder-readiness-assessment',
    name: 'Founder Readiness Assessment',
    tagline: 'A quick read on your practical founder readiness.',
    description:
      'Helps prospective founders reflect on motivation, uncertainty, customer focus, discipline and personal readiness for entrepreneurship. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: true,
  },
  {
    slug: 'entrepreneurial-risk-orientation',
    name: 'Entrepreneurial Risk Orientation',
    tagline: 'A quick read on your entrepreneurial risk orientation.',
    description:
      'Maps a founder’s natural preference for caution, experimentation, calculated commitment and bold risk-taking. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'decision-making-under-uncertainty',
    name: 'Decision-Making Under Uncertainty',
    tagline: 'A quick read on your decision-making under uncertainty.',
    description:
      'Assesses how effectively a founder frames, tests and commits to decisions when information is incomplete. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'co-founder-working-alignment',
    name: 'Co-Founder Working Alignment',
    tagline: 'A quick read on your co-founder working alignment.',
    description:
      'Examines the clarity, trust, role discipline and conflict habits that support a healthy co-founder working relationship. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'delegation-readiness',
    name: 'Delegation Readiness',
    tagline: 'A quick read on your delegation readiness.',
    description:
      'Assesses a founder’s ability to transfer ownership, define outcomes and avoid becoming the venture’s operating bottleneck. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'control-and-trust-pattern',
    name: 'Control and Trust Pattern',
    tagline: 'A quick read on your control and trust pattern.',
    description:
      'Maps the extent to which a founder retains control, uses structured oversight or transfers meaningful trust to others. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'vision-to-execution-balance',
    name: 'Vision-to-Execution Balance',
    tagline: 'A quick read on your vision-to-execution balance.',
    description:
      'Assesses the ability to translate an ambitious direction into priorities, experiments, ownership and operating rhythm. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'founder-burnout-warning-signs',
    name: 'Founder Burnout Warning Signs',
    tagline: 'A quick read on your founder-burnout warning signs.',
    description:
      'Helps founders notice exhaustion, identity pressure, isolation, detachment and unsustainable operating habits. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'fundraising-readiness-mindset',
    name: 'Fundraising Readiness Mindset',
    tagline: 'A quick read on your fundraising readiness.',
    description:
      'Explores evidence, investor communication, resilience and expectations before beginning a fundraising process. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },
  {
    slug: 'founder-learning-agility',
    name: 'Founder Learning Agility',
    tagline: 'A quick read on your founder learning agility.',
    description:
      'Assesses how effectively a founder seeks evidence, updates beliefs and converts experience into better decisions. Ten honest questions, instant results, completely private.',
    area: 'founders',
    free: false,
  },

  // Gen Z & Digital Life (10)
  {
    slug: 'digital-overload-check',
    name: 'Digital Overload Check',
    tagline: 'A quick read on your digital overload.',
    description:
      'Helps young adults reflect on constant connectivity, mental fatigue, sleep disruption and difficulty disengaging from screens. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: true,
  },
  {
    slug: 'social-comparison-pressure',
    name: 'Social Comparison Pressure',
    tagline: 'A quick read on your social-comparison pressure.',
    description:
      'Explores how strongly other people’s achievements, appearance and online visibility influence self-evaluation. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'fomo-response-pattern',
    name: 'FOMO Response Pattern',
    tagline: 'A quick read on your fear of missing out.',
    description:
      'Examines the fear of missing opportunities, social experiences, trends or information and how it affects choices. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'online-identity-balance',
    name: 'Online Identity Balance',
    tagline: 'A quick read on your balanced online identity.',
    description:
      'Assesses authenticity, privacy, boundaries and the relationship between online presentation and offline self-worth. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'career-uncertainty-tolerance',
    name: 'Career Uncertainty Tolerance',
    tagline: 'A quick read on your career uncertainty tolerance.',
    description:
      'Explores how well a young adult can move forward when career direction, opportunities and outcomes remain unclear. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'academic-pressure-pattern',
    name: 'Academic Pressure Pattern',
    tagline: 'A quick read on your academic pressure.',
    description:
      'Helps students reflect on performance pressure, perfectionism, fear of failure and recovery around study. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'external-validation-dependence',
    name: 'External Validation Dependence',
    tagline: 'A quick read on your external-validation dependence.',
    description:
      'Examines how strongly approval, praise, attention and others’ reactions determine confidence and choices. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'friendship-and-belonging-check',
    name: 'Friendship and Belonging Check',
    tagline: 'A quick read on your healthy friendship and belonging.',
    description:
      'Explores the quality, reciprocity and emotional safety of a young adult’s friendship network. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'attention-fragmentation-check',
    name: 'Attention Fragmentation Check',
    tagline: 'A quick read on your attention fragmentation.',
    description:
      'Assesses frequent task-switching, interrupted concentration and difficulty sustaining attention in study or work. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },
  {
    slug: 'independent-living-readiness',
    name: 'Independent Living Readiness',
    tagline: 'A quick read on your independent-living readiness.',
    description:
      'Explores practical responsibility, self-management, help-seeking and emotional readiness for greater independence. Ten honest questions, instant results, completely private.',
    area: 'gen-z',
    free: false,
  },

  // Career Direction (10)
  {
    slug: 'career-clarity-check',
    name: 'Career Clarity Check',
    tagline: 'A quick read on your career clarity.',
    description:
      'Assesses how clearly a person understands preferred direction, values, strengths and next steps in work. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: true,
  },
  {
    slug: 'role-fit-reflection',
    name: 'Role Fit Reflection',
    tagline: 'A quick read on your current role fit.',
    description:
      'Helps users evaluate alignment between a current role and their strengths, values, work preferences and development needs. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'strengths-in-action-assessment',
    name: 'Strengths-in-Action Assessment',
    tagline: 'A quick read on your strengths use in action.',
    description:
      'Explores whether a person can recognise, apply and communicate their strengths in real work situations. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'learning-agility-check',
    name: 'Learning Agility Check',
    tagline: 'A quick read on your professional learning agility.',
    description:
      'Assesses openness to feedback, experimentation, unlearning and applying lessons across new professional situations. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'career-change-readiness',
    name: 'Career Change Readiness',
    tagline: 'A quick read on your career-change readiness.',
    description:
      'Explores motivation, evidence, financial preparation and emotional readiness for a meaningful career transition. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'promotion-readiness',
    name: 'Promotion Readiness',
    tagline: 'A quick read on your promotion readiness.',
    description:
      'Assesses evidence of broader contribution, leadership behaviour, business understanding and readiness for increased responsibility. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'networking-comfort-assessment',
    name: 'Networking Comfort Assessment',
    tagline: 'A quick read on your professional networking comfort.',
    description:
      'Explores confidence in building authentic professional relationships, asking for help and maintaining contact. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'meaning-at-work-reflection',
    name: 'Meaning at Work Reflection',
    tagline: 'A quick read on your meaning at work.',
    description:
      'Explores purpose, contribution, values and whether a person can locate meaning within or beyond a current role. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'side-hustle-readiness',
    name: 'Side-Hustle Readiness',
    tagline: 'A quick read on your side-hustle readiness.',
    description:
      'Assesses clarity, time capacity, discipline, market testing and financial expectations before starting a side business. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },
  {
    slug: 'future-skills-readiness',
    name: 'Future Skills Readiness',
    tagline: 'A quick read on your future-skills readiness.',
    description:
      'Explores awareness, adaptability and deliberate action to remain professionally relevant as work changes. Ten honest questions, instant results, completely private.',
    area: 'career-direction',
    free: false,
  },

  // Family & Parenting (10)
  {
    slug: 'parenting-communication-pattern',
    name: 'Parenting Communication Pattern',
    tagline: 'A quick read on your constructive parenting communication.',
    description:
      'Explores listening, clarity, emotional safety and age-appropriate communication between a parent and child. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: true,
  },
  {
    slug: 'parent-teen-connection-check',
    name: 'Parent-Teen Connection Check',
    tagline: 'A quick read on your parent-teen connection.',
    description:
      'Helps parents reflect on trust, autonomy, listening and connection with an adolescent. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'family-boundary-balance',
    name: 'Family Boundary Balance',
    tagline: 'A quick read on your healthy family boundaries.',
    description:
      'Assesses privacy, responsibility, involvement and autonomy within family relationships. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'caregiver-load-reflection',
    name: 'Caregiver Load Reflection',
    tagline: 'A quick read on your caregiver strain.',
    description:
      'Helps people providing family care notice emotional load, practical strain, isolation and sustainability. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'family-conflict-response',
    name: 'Family Conflict Response',
    tagline: 'A quick read on your constructive family-conflict response.',
    description:
      'Explores how a family handles disagreement, hierarchy, emotion and repair. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'intergenerational-expectations-check',
    name: 'Intergenerational Expectations Check',
    tagline: 'A quick read on your intergenerational expectation strain.',
    description:
      'Highlights pressure created by differing expectations about duty, marriage, career, money, care and independence across generations. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'parenting-under-stress',
    name: 'Parenting Under Stress',
    tagline: 'A quick read on your stress-related parenting disruption.',
    description:
      'Assesses how pressure affects patience, consistency, repair and self-regulation in parenting. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'couple-to-parent-role-balance',
    name: 'Couple-to-Parent Role Balance',
    tagline: 'A quick read on your couple-to-parent role balance.',
    description:
      'Explores how well partners protect communication, teamwork and connection after becoming parents. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'sibling-relationship-pattern',
    name: 'Sibling Relationship Pattern',
    tagline: 'A quick read on your healthy adult sibling relationship.',
    description:
      'Assesses reciprocity, comparison, history, boundaries and adult connection between siblings. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },
  {
    slug: 'family-decision-making-style',
    name: 'Family Decision-Making Style',
    tagline: 'A quick read on your collaborative family decision-making.',
    description:
      'Explores participation, transparency, authority and follow-through in important family decisions. Ten honest questions, instant results, completely private.',
    area: 'family-parenting',
    free: false,
  },

  // Life Transitions (10)
  {
    slug: 'psychological-retirement-readiness',
    name: 'Psychological Retirement Readiness',
    tagline: 'A quick read on your psychological retirement readiness.',
    description:
      'Explores identity, routine, relationships, purpose and emotional preparation for retirement. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: true,
  },
  {
    slug: 'attitude-towards-ageing',
    name: 'Attitude Towards Ageing',
    tagline: 'A quick read on your constructive attitude towards ageing.',
    description:
      'Assesses beliefs, flexibility, self-respect and openness to growth in later life. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'purpose-after-50',
    name: 'Purpose After 50',
    tagline: 'A quick read on your purpose after 50.',
    description:
      'Explores clarity, contribution, curiosity and meaningful direction in the second half of life. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'life-transition-adaptability',
    name: 'Life Transition Adaptability',
    tagline: 'A quick read on your life-transition adaptability.',
    description:
      'Assesses flexibility, emotional processing, planning and support during major life transitions. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'identity-beyond-work',
    name: 'Identity Beyond Work',
    tagline: 'A quick read on your identity beyond work.',
    description:
      'Explores whether self-worth and identity are supported by relationships, interests, values and contribution beyond employment. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'social-connection-check',
    name: 'Social Connection Check',
    tagline: 'A quick read on your social connection.',
    description:
      'Assesses the availability, diversity and quality of meaningful social connection in later adulthood. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'meaning-and-legacy-reflection',
    name: 'Meaning and Legacy Reflection',
    tagline: 'A quick read on your meaning and legacy clarity.',
    description:
      'Explores contribution, values, relationships and the kind of influence a person hopes to leave. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'change-and-loss-adjustment',
    name: 'Change and Loss Adjustment',
    tagline: 'A quick read on your adjustment to change and loss.',
    description:
      'Helps users reflect on emotional processing, support, identity and adaptation after significant change or loss. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'health-behaviour-motivation',
    name: 'Health Behaviour Motivation',
    tagline: 'A quick read on your health-behaviour motivation.',
    description:
      'Explores motivation, consistency, self-efficacy and practical planning around health-supporting behaviour. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
  {
    slug: 'reinvention-readiness',
    name: 'Reinvention Readiness',
    tagline: 'A quick read on your reinvention readiness.',
    description:
      'Assesses curiosity, identity flexibility, practical experimentation and confidence to begin a new chapter. Ten honest questions, instant results, completely private.',
    area: 'life-transitions',
    free: false,
  },
] as const

/** How many assessments each area holds. */
export const COUNT_BY_AREA = new Map<AreaKey, number>()
for (const assessment of ASSESSMENTS) COUNT_BY_AREA.set(assessment.area, (COUNT_BY_AREA.get(assessment.area) ?? 0) + 1)
