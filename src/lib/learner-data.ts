export type Learner = {
  name: string;
  initials: string;
  learnerId: string;
  applicationStage: string;
  applicationProgress: number;
};

export const learner: Learner = {
  name: "Tariqul Islam",
  initials: "TI",
  learnerId: "#88291",
  applicationStage: "Theory Stage",
  applicationProgress: 75,
};

export type Category =
  | "Mandatory"
  | "Cautionary"
  | "Informatory"
  | "Road Marking";

export type TrafficSign = {
  id: string;
  name: string;
  category: Category;
  description: string;
  meaning: string;
  learned: boolean;
  emoji: string;
  color: string;
};

export const trafficSigns: TrafficSign[] = [
  { id: "ms-01", name: "Stop", category: "Mandatory", meaning: "Vehicles must come to a complete stop.", description: "Octagonal red sign requiring full stop at the line before proceeding when safe.", learned: true, emoji: "🛑", color: "var(--brta-red)" },
  { id: "ms-02", name: "No Entry", category: "Mandatory", meaning: "Entry is prohibited for all vehicles.", description: "A red circle with a horizontal white bar — vehicles must not enter.", learned: true, emoji: "⛔", color: "var(--brta-red)" },
  { id: "ms-03", name: "No U-Turn", category: "Mandatory", meaning: "Taking a U-turn is not allowed here.", description: "Red circle crossing out a U-turn arrow.", learned: true, emoji: "↩️", color: "var(--brta-red)" },
  { id: "ms-04", name: "No Horn", category: "Mandatory", meaning: "Use of horn is prohibited.", description: "Common near hospitals, schools and silent zones.", learned: false, emoji: "📯", color: "var(--brta-red)" },
  { id: "ms-05", name: "Speed Limit 40", category: "Mandatory", meaning: "Maximum speed permitted is 40 km/h.", description: "Speed should not exceed the value shown inside the red circle.", learned: true, emoji: "4️⃣0️⃣", color: "var(--brta-red)" },
  { id: "ms-06", name: "Keep Left", category: "Mandatory", meaning: "Vehicles must keep to the left side.", description: "Blue circular sign directing traffic to the left of the divider.", learned: false, emoji: "⬅️", color: "#1d4ed8" },
  { id: "cs-01", name: "Pedestrian Crossing", category: "Cautionary", meaning: "Watch out for pedestrians crossing ahead.", description: "Triangular warning sign — slow down and yield to pedestrians.", learned: true, emoji: "🚶", color: "#b45309" },
  { id: "cs-02", name: "School Ahead", category: "Cautionary", meaning: "School zone — drive slowly.", description: "Children may be on or near the road during school hours.", learned: false, emoji: "🏫", color: "#b45309" },
  { id: "cs-03", name: "Right Hand Curve", category: "Cautionary", meaning: "Road curves sharply to the right.", description: "Reduce speed and avoid overtaking on the curve.", learned: true, emoji: "↪️", color: "#b45309" },
  { id: "cs-04", name: "Slippery Road", category: "Cautionary", meaning: "Road surface is slippery.", description: "Common in wet or oily conditions — brake gently.", learned: false, emoji: "💧", color: "#b45309" },
  { id: "is-01", name: "Hospital", category: "Informatory", meaning: "Hospital is located ahead.", description: "Drive quietly, do not use horn near hospital zones.", learned: true, emoji: "🏥", color: "var(--brta-green)" },
  { id: "is-02", name: "Parking", category: "Informatory", meaning: "Parking area available.", description: "Parking allowed in the marked area as per regulations.", learned: false, emoji: "🅿️", color: "var(--brta-green)" },
  { id: "is-03", name: "Fuel Station", category: "Informatory", meaning: "Fuel station ahead.", description: "Petrol, diesel or CNG refueling station available.", learned: false, emoji: "⛽", color: "var(--brta-green)" },
  { id: "rm-01", name: "Solid White Line", category: "Road Marking", meaning: "Do not cross or change lanes.", description: "Single solid white line — lane changing prohibited.", learned: true, emoji: "➖", color: "#475569" },
  { id: "rm-02", name: "Broken White Line", category: "Road Marking", meaning: "Lane change permitted if safe.", description: "Broken lines indicate that lane changing is allowed when safe.", learned: false, emoji: "┄", color: "#475569" },
  { id: "rm-03", name: "Yellow Line", category: "Road Marking", meaning: "Separates opposing traffic.", description: "Do not cross a solid yellow line for overtaking.", learned: false, emoji: "🟨", color: "#ca8a04" },
];

export type Question = {
  id: string;
  category: Category;
  difficulty: "Easy" | "Medium" | "Hard";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const questionBank: Question[] = [
  {
    id: "q1",
    category: "Mandatory",
    difficulty: "Easy",
    prompt: "A red circle with a horizontal white bar indicates:",
    options: ["One way traffic", "No entry for all vehicles", "Stop and wait for signal", "No U-turn permitted"],
    correctIndex: 1,
    explanation: "A red circle with a white horizontal bar means 'No Entry' — no vehicle may enter this road.",
  },
  {
    id: "q2",
    category: "Cautionary",
    difficulty: "Easy",
    prompt: "What does a triangular sign with a pedestrian symbol mean?",
    options: ["Pedestrian crossing ahead", "School zone", "Parking for disabled", "No pedestrians"],
    correctIndex: 0,
    explanation: "Triangular warning signs alert drivers — this one warns of a pedestrian crossing ahead.",
  },
  {
    id: "q3",
    category: "Mandatory",
    difficulty: "Medium",
    prompt: "Maximum speed allowed in residential areas of Dhaka is generally:",
    options: ["20 km/h", "30 km/h", "40 km/h", "60 km/h"],
    correctIndex: 2,
    explanation: "Residential and commercial areas of Dhaka generally restrict vehicles to 40 km/h.",
  },
  {
    id: "q4",
    category: "Informatory",
    difficulty: "Easy",
    prompt: "A blue square 'H' sign denotes:",
    options: ["Hotel", "Hospital", "Highway", "Helipad"],
    correctIndex: 1,
    explanation: "A blue informatory sign with the letter 'H' indicates a Hospital nearby — avoid using the horn.",
  },
  {
    id: "q5",
    category: "Road Marking",
    difficulty: "Medium",
    prompt: "A solid yellow line in the middle of the road means:",
    options: ["You may overtake", "Do not cross or overtake", "Lane change allowed", "Parking lane"],
    correctIndex: 1,
    explanation: "Solid yellow lines separate opposing traffic — you must not cross or overtake.",
  },
  {
    id: "q6",
    category: "Mandatory",
    difficulty: "Easy",
    prompt: "What should you do when you see a STOP sign at an intersection?",
    options: ["Slow down and proceed", "Honk and continue", "Come to a full stop and proceed when safe", "Stop only if other vehicles are present"],
    correctIndex: 2,
    explanation: "STOP requires a complete halt regardless of traffic, then proceed only when the way is clear.",
  },
  {
    id: "q7",
    category: "Cautionary",
    difficulty: "Hard",
    prompt: "On a slippery road sign, the safest action is to:",
    options: ["Brake hard", "Increase speed", "Reduce speed and avoid sudden braking", "Switch on hazard lights"],
    correctIndex: 2,
    explanation: "On slippery roads, sudden braking can cause skidding — reduce speed smoothly.",
  },
  {
    id: "q8",
    category: "Mandatory",
    difficulty: "Medium",
    prompt: "When the traffic light turns yellow, you should:",
    options: ["Speed up to cross", "Stop if it is safe to do so", "Honk and proceed", "Ignore it"],
    correctIndex: 1,
    explanation: "Yellow means prepare to stop — stop unless you are too close to the intersection to do so safely.",
  },
  {
    id: "q9",
    category: "Informatory",
    difficulty: "Easy",
    prompt: "Which sign indicates a fuel station ahead?",
    options: ["Red triangle with flame", "Blue square with petrol pump symbol", "Yellow circle with 'F'", "Green diamond"],
    correctIndex: 1,
    explanation: "Blue informatory squares with a pump icon mark fuel stations.",
  },
  {
    id: "q10",
    category: "Mandatory",
    difficulty: "Hard",
    prompt: "While driving in fog, you should use:",
    options: ["High beam headlights", "Low beam headlights", "Hazard lights only", "No lights"],
    correctIndex: 1,
    explanation: "High beams reflect off fog and reduce visibility — use low beams or fog lamps.",
  },
  {
    id: "q11",
    category: "Road Marking",
    difficulty: "Easy",
    prompt: "Broken white lines between lanes mean:",
    options: ["No lane change", "Lane change allowed if safe", "Only buses may change lanes", "Stop line"],
    correctIndex: 1,
    explanation: "Broken white lines permit lane changes when it is safe to do so.",
  },
  {
    id: "q12",
    category: "Cautionary",
    difficulty: "Medium",
    prompt: "Near a school zone, you must:",
    options: ["Use the horn frequently", "Maintain normal speed", "Reduce speed and watch for children", "Overtake quickly"],
    correctIndex: 2,
    explanation: "School zones require reduced speed and heightened vigilance for children.",
  },
  {
    id: "q13",
    category: "Mandatory",
    difficulty: "Medium",
    prompt: "A learner driver in Bangladesh must always carry:",
    options: ["A friend", "A licensed driver", "BRTA officer", "Nothing required"],
    correctIndex: 1,
    explanation: "Learners must be accompanied by a person holding a valid driving licence.",
  },
  {
    id: "q14",
    category: "Informatory",
    difficulty: "Easy",
    prompt: "A green 'P' on a blue background indicates:",
    options: ["Petrol", "Parking allowed", "Police station", "Pedestrian only"],
    correctIndex: 1,
    explanation: "A 'P' on an informatory sign indicates a permitted parking area.",
  },
  {
    id: "q15",
    category: "Mandatory",
    difficulty: "Hard",
    prompt: "The minimum age to apply for a learner licence for a private car in Bangladesh is:",
    options: ["16 years", "18 years", "20 years", "21 years"],
    correctIndex: 1,
    explanation: "Per BRTA rules, the minimum age for a non-professional (private car) learner licence is 18.",
  },
  {
    id: "q16",
    category: "Cautionary",
    difficulty: "Medium",
    prompt: "A triangular sign with two cars and an arrow means:",
    options: ["Overtaking allowed", "No overtaking", "Two-way traffic", "Lane merges"],
    correctIndex: 2,
    explanation: "This warning indicates two-way traffic — keep to your side and avoid risky overtaking.",
  },
  {
    id: "q17",
    category: "Mandatory",
    difficulty: "Easy",
    prompt: "Wearing a seat belt is:",
    options: ["Optional", "Mandatory for front seat", "Only on highways", "Only for the driver"],
    correctIndex: 1,
    explanation: "Seat belts are mandatory for front seat occupants under Bangladesh traffic regulations.",
  },
  {
    id: "q18",
    category: "Road Marking",
    difficulty: "Hard",
    prompt: "A zigzag yellow line near a bus stop means:",
    options: ["Bus parking", "No parking", "Slow down", "Pedestrian only"],
    correctIndex: 1,
    explanation: "Zigzag yellow lines indicate that parking is prohibited in that area.",
  },
  {
    id: "q19",
    category: "Mandatory",
    difficulty: "Medium",
    prompt: "Driving under the influence of alcohol in Bangladesh is:",
    options: ["Legal up to 0.05%", "Strictly prohibited", "Allowed for private vehicles", "Allowed off highways"],
    correctIndex: 1,
    explanation: "Driving under the influence of alcohol is strictly prohibited under Bangladesh law.",
  },
  {
    id: "q20",
    category: "Cautionary",
    difficulty: "Easy",
    prompt: "A diamond shaped sign generally indicates:",
    options: ["Information", "Warning or caution", "Mandatory action", "Route number"],
    correctIndex: 1,
    explanation: "Diamond/triangular shapes typically convey warnings — proceed with caution.",
  },
];

export type Lesson = {
  id: string;
  title: string;
  module: string;
  duration: string;
  completed: boolean;
  description: string;
};

export const theoryLessons: Lesson[] = [
  { id: "l1", title: "Introduction to Bangladesh Traffic Law", module: "Foundations", duration: "12 min", completed: true, description: "Overview of the Motor Vehicles Ordinance and BRTA regulations." },
  { id: "l2", title: "Right of Way at Intersections", module: "Foundations", duration: "9 min", completed: true, description: "Who proceeds first at unmarked and signalled intersections." },
  { id: "l3", title: "Traffic Lights and Signals", module: "Signals", duration: "15 min", completed: true, description: "Red, yellow, green and arrow signals — what each means in practice." },
  { id: "l4", title: "Speed Limits and Zones", module: "Road Rules", duration: "11 min", completed: true, description: "City, highway and school zone limits across Bangladesh." },
  { id: "l5", title: "Overtaking Safely", module: "Driving Skills", duration: "14 min", completed: false, description: "When and where overtaking is permitted, and how to do it safely." },
  { id: "l6", title: "Night Driving", module: "Conditions", duration: "10 min", completed: false, description: "Headlight use, glare management, and reduced visibility tactics." },
  { id: "l7", title: "Driving in Monsoon", module: "Conditions", duration: "13 min", completed: false, description: "Wet roads, aquaplaning, and emergency braking in rain." },
  { id: "l8", title: "Roundabouts and U-Turns", module: "Driving Skills", duration: "8 min", completed: false, description: "Yield rules and lane discipline in roundabouts." },
];

export type Activity = {
  id: string;
  title: string;
  meta: string;
  type: "lesson" | "exam" | "quiz";
};

export const recentActivity: Activity[] = [
  { id: "a1", type: "exam", title: "Mock Exam Completed", meta: "2 hours ago • Score 18/20 • Passed" },
  { id: "a2", type: "lesson", title: "Lesson: Traffic Lights and Signals", meta: "Yesterday • Finished" },
  { id: "a3", type: "quiz", title: "Quiz: Cautionary Signs", meta: "Oct 12 • Score 10/10" },
  { id: "a4", type: "lesson", title: "Lesson: Speed Limits and Zones", meta: "Oct 11 • Finished" },
];

export type ExamResult = {
  id: string;
  date: string;
  score: number;
  total: number;
  passed: boolean;
  durationMin: number;
};

export const examHistory: ExamResult[] = [
  { id: "e1", date: "Oct 14, 2025", score: 18, total: 20, passed: true, durationMin: 14 },
  { id: "e2", date: "Oct 09, 2025", score: 16, total: 20, passed: true, durationMin: 17 },
  { id: "e3", date: "Oct 03, 2025", score: 14, total: 20, passed: false, durationMin: 19 },
  { id: "e4", date: "Sep 27, 2025", score: 17, total: 20, passed: true, durationMin: 16 },
  { id: "e5", date: "Sep 21, 2025", score: 13, total: 20, passed: false, durationMin: 20 },
];

export const examStats = {
  total: examHistory.length,
  best: Math.max(...examHistory.map((e) => e.score)),
  last: examHistory[0].score,
  lastPassed: examHistory[0].passed,
  avg: Math.round((examHistory.reduce((s, e) => s + e.score, 0) / examHistory.length) * 10) / 10,
};

export const PASS_MARK = 15;
export const EXAM_QUESTIONS = 20;
export const EXAM_MINUTES = 20;
