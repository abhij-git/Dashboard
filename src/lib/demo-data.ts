export type SignupPoint = { week: string; signups: number };
export type ParticipationPoint = {
  event: "Workshop" | "Hackathon" | "Mentorship";
  participants: number;
};
export type DomainSlice = { domain: string; value: number };

export type InitiativeMilestone = {
  range: string;
  phase: string;
  bullets: string[];
};

export type StudentProject = {
  name: string;
  members: string[];
  category: "NLP" | "Computer Vision" | "ML";
  status: "In progress" | "Completed" | "Planning";
  mentor: string;
};

export const overviewMetrics = [
  { label: "Total Students Registered", value: "100+" },
  { label: "Projects Completed", value: "30" },
  { label: "Volunteer Mentors", value: "8" },
  { label: "Workshops Conducted", value: "3" },
] as const;

export const signupTrend: SignupPoint[] = [
  { week: "W1", signups: 6 },
  { week: "W2", signups: 12 },
  { week: "W3", signups: 18 },
  { week: "W4", signups: 20 },
  { week: "W5", signups: 16 },
  { week: "W6", signups: 22 },
  { week: "W7", signups: 26 },
];

export const participationByEvent: ParticipationPoint[] = [
  { event: "Workshop", participants: 78 },
  { event: "Hackathon", participants: 56 },
  { event: "Mentorship", participants: 34 },
];

export const phases = [
  { key: "discovery", label: "Discovery", progress: 100 },
  { key: "planning", label: "Planning", progress: 100 },
  { key: "prototype", label: "Prototype", progress: 90 },
  { key: "launch-prep", label: "Launch Preparation", progress: 75 },
  { key: "launch", label: "Launch", progress: 35 },
] as const;

export const initiativeTimeline: InitiativeMilestone[] = [
  {
    range: "Week 1–2",
    phase: "Discovery",
    bullets: ["Surveyed 50+ students", "Interviewed 5 faculty members"],
  },
  {
    range: "Week 3",
    phase: "Planning",
    bullets: ["Formed 4-member core team", "Defined roles and project roadmap"],
  },
  {
    range: "Week 4",
    phase: "Prototype",
    bullets: ["Built workshop content", "Created project submission portal"],
  },
  {
    range: "Week 5–6",
    phase: "Launch Preparation",
    bullets: ["Marketing campaign", "Mentor recruitment", "Venue logistics"],
  },
  {
    range: "Week 7",
    phase: "Launch",
    bullets: ["Hosted AI workshop + hackathon", "Collected feedback and analytics"],
  },
];

export const projects: StudentProject[] = [
  {
    name: "Campus FAQ Copilot",
    members: ["Aanya", "Rohit", "Kunal"],
    category: "NLP",
    status: "Completed",
    mentor: "Dr. Mehta",
  },
  {
    name: "Lab Safety Vision",
    members: ["Sara", "Ishan"],
    category: "Computer Vision",
    status: "In progress",
    mentor: "Priya (Industry Mentor)",
  },
  {
    name: "Study Plan Recommender",
    members: ["Neel", "Anika", "Vikram"],
    category: "ML",
    status: "In progress",
    mentor: "Prof. Sharma",
  },
  {
    name: "Attendance Anomaly Detector",
    members: ["Fatima", "Arjun"],
    category: "ML",
    status: "Planning",
    mentor: "Akash (Alumni Mentor)",
  },
  {
    name: "Accessible Notes Summarizer",
    members: ["Maya", "Dev", "Hina"],
    category: "NLP",
    status: "Completed",
    mentor: "Neha (Volunteer Mentor)",
  },
  {
    name: "Smart Queue Estimator",
    members: ["Kabir", "Tara"],
    category: "Computer Vision",
    status: "In progress",
    mentor: "Dr. Rao",
  },
];

export const domainBreakdown: DomainSlice[] = [
  { domain: "NLP", value: 42 },
  { domain: "Computer Vision", value: 33 },
  { domain: "ML", value: 25 },
];

export const engagement = {
  weeklyActive: 68,
  avgSessionMins: 24,
  eventAttendanceRate: 0.74,
  mentorResponseHours: 10,
  feedbackScore: 4.6,
};

export const lessonsLearned = {
  workedWell: [
    "Testing assumptions early with short surveys and quick prototypes",
    "Mentor office hours created momentum and accountability",
    "Small weekly wins kept the team aligned and motivated",
  ],
  challenges: [
    "Scheduling across students, mentors, and venues",
    "Keeping scope realistic for a 7-week runway",
    "Balancing depth vs. accessibility for mixed skill levels",
  ],
  keyLearnings: [
    "Mentorship multiplies outcomes—invest early in the pipeline",
    "Timebox decisions; iterate rather than perfect",
    "Make logistics a first-class workstream",
  ],
};

