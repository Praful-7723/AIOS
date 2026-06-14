import React, { createContext, useContext, useState, useEffect } from "react";

// ────────────────────────────────────────────────────────
// INTERFACES & TYPES DEFINITIONS
// ────────────────────────────────────────────────────────

export interface Question {
  id: string;
  questionText: string;
  type: "mcq" | "boolean" | "fill";
  options?: string[]; // MCQs
  correctAnswer: string; // Correct answer text
  subject: string;
  topic: string;
  chapter: string;
  difficulty: "Easy" | "Medium" | "Hard";
  marks: number;
}

export interface Assessment {
  id: string;
  title: string;
  subject: string;
  topic: string;
  questionIds: string[];
  status: "Draft" | "Published" | "Completed";
  dateAssigned: string;
  totalMarks: number;
}

export interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  assessmentId: string;
  assessmentTitle: string;
  answers: Record<string, string>;
  score: number; // Percentage score (0 - 100)
  marksObtained: number;
  totalMarks: number;
  dateSubmitted: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: "student" | "teacher" | "principal" | "management";
  // Role specific fields
  classSection?: string;
  rollNumber?: string;
  subjects?: string[];
  classesAssigned?: string[];
  institution?: string;
  overallRating?: string;
  totalSchools?: number;
  topicMastery?: number;
}

export interface CurriculumTopic {
  board: string;
  subject: string;
  chapter: string;
  topic: string;
}

export interface CSVImportResult {
  success: boolean;
  importedCount: number;
  errors: string[];
}

interface DatabaseContextType {
  questions: Question[];
  assessments: Assessment[];
  submissions: Submission[];
  profiles: Record<string, UserProfile>;
  curriculum: CurriculumTopic[];
  
  // Question CRUD
  addQuestion: (q: Omit<Question, "id">) => Question;
  updateQuestion: (id: string, q: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  
  // Assessment actions
  addAssessment: (a: Omit<Assessment, "id" | "totalMarks">) => Assessment;
  updateAssessment: (id: string, a: Partial<Assessment>) => void;
  deleteAssessment: (id: string) => void;
  publishAssessment: (id: string) => void;
  
  // Submission action
  submitAssessment: (studentId: string, assessmentId: string, answers: Record<string, string>) => Submission;
  
  // CSV / Marks import
  importCSV: (csvText: string, assessmentId: string) => CSVImportResult;
  
  // Profile actions
  updateProfile: (role: "student" | "teacher" | "principal" | "management", data: Partial<UserProfile>) => void;

  // Student analytics computation helpers
  getStudentWeakTopics: (studentId: string) => { strong: string[]; moderate: string[]; weak: string[] };
  getStudentPerformanceTrends: (studentId: string) => { label: string; score: number }[];
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

// ────────────────────────────────────────────────────────
// SEED DATA INITIALIZERS
// ────────────────────────────────────────────────────────

const initialQuestions: Question[] = [
  {
    id: "q1",
    questionText: "Factor the quadratic equation: x² - 5x + 6 = 0.",
    type: "mcq",
    options: ["(x - 2)(x - 3) = 0", "(x + 2)(x + 3) = 0", "(x - 1)(x - 6) = 0", "(x - 5)(x + 6) = 0"],
    correctAnswer: "(x - 2)(x - 3) = 0",
    subject: "Mathematics",
    topic: "Algebra",
    chapter: "Quadratic Equations",
    difficulty: "Medium",
    marks: 5
  },
  {
    id: "q2",
    questionText: "What is the sum of the interior angles of a regular hexagon?",
    type: "mcq",
    options: ["720 degrees", "540 degrees", "360 degrees", "900 degrees"],
    correctAnswer: "720 degrees",
    subject: "Mathematics",
    topic: "Geometry",
    chapter: "Polygons",
    difficulty: "Easy",
    marks: 3
  },
  {
    id: "q3",
    questionText: "The volume of a cylinder with radius r and height h is given by which formula?",
    type: "mcq",
    options: ["πr²h", "2πrh", "1/3πr²h", "4/3πr³"],
    correctAnswer: "πr²h",
    subject: "Mathematics",
    topic: "Mensuration",
    chapter: "Surface Areas & Volumes",
    difficulty: "Easy",
    marks: 4
  },
  {
    id: "q4",
    questionText: "Which law of motion states that for every action, there is an equal and opposite reaction?",
    type: "mcq",
    options: ["Newton's Third Law", "Newton's First Law", "Newton's Second Law", "Law of Gravitation"],
    correctAnswer: "Newton's Third Law",
    subject: "Physics",
    topic: "Forces",
    chapter: "Laws of Motion",
    difficulty: "Easy",
    marks: 2
  },
  {
    id: "q5",
    questionText: "A lens that is thicker in the middle than at the edges is called a convex lens.",
    type: "boolean",
    options: ["True", "False"],
    correctAnswer: "True",
    subject: "Physics",
    topic: "Optics",
    chapter: "Light Refraction",
    difficulty: "Easy",
    marks: 3
  },
  {
    id: "q6",
    questionText: "What is the primary chemical formula of Methane gas?",
    type: "fill",
    correctAnswer: "CH4",
    subject: "Chemistry",
    topic: "Organic Compounds",
    chapter: "Carbon Compounds",
    difficulty: "Easy",
    marks: 2
  },
  {
    id: "q7",
    questionText: "Solve for x in the basic algebraic linear equation: 3x + 7 = 22.",
    type: "mcq",
    options: ["x = 5", "x = 6", "x = 4", "x = 7"],
    correctAnswer: "x = 5",
    subject: "Mathematics",
    topic: "Algebra",
    chapter: "Linear Equations",
    difficulty: "Easy",
    marks: 2
  },
  {
    id: "q8",
    questionText: "A light ray passing obliquely from a rarer medium (air) to a denser medium (glass) bends:",
    type: "mcq",
    options: ["Towards the normal", "Away from the normal", "Straight through without bending", "Completely reflected back"],
    correctAnswer: "Towards the normal",
    subject: "Physics",
    topic: "Optics",
    chapter: "Light Refraction",
    difficulty: "Medium",
    marks: 4
  },
  {
    id: "q9",
    questionText: "What stable subatomic particle in an atom has a negative electrical charge?",
    type: "fill",
    correctAnswer: "Electron",
    subject: "Chemistry",
    topic: "Atomic Structure",
    chapter: "Structure of Atom",
    difficulty: "Easy",
    marks: 2
  },
  {
    id: "q10",
    questionText: "A triangle with all three sides of equal length is called an ________ triangle.",
    type: "fill",
    correctAnswer: "equilateral",
    subject: "Mathematics",
    topic: "Geometry",
    chapter: "Triangles",
    difficulty: "Easy",
    marks: 3
  },
  {
    id: "q11",
    questionText: "What is the acceleration due to gravity on Earth's surface (approximate)?",
    type: "mcq",
    options: ["9.8 m/s²", "8.9 m/s²", "10.5 m/s²", "9.8 cm/s²"],
    correctAnswer: "9.8 m/s²",
    subject: "Physics",
    topic: "Forces",
    chapter: "Gravity",
    difficulty: "Easy",
    marks: 2
  },
  {
    id: "q12",
    questionText: "Which elements are combined to form Table Salt?",
    type: "mcq",
    options: ["Sodium and Chlorine", "Sodium and Carbon", "Hydrogen and Oxygen", "Nitrogen and Carbon"],
    correctAnswer: "Sodium and Chlorine",
    subject: "Chemistry",
    topic: "Atomic Structure",
    chapter: "Chemical Bonding",
    difficulty: "Easy",
    marks: 2
  }
];

const initialAssessments: Assessment[] = [
  {
    id: "a1",
    title: "Grade 8 Mathematics Mid-Term",
    subject: "Mathematics",
    topic: "Algebra",
    questionIds: ["q1", "q7", "q2", "q10"],
    status: "Completed",
    dateAssigned: "2026-05-15",
    totalMarks: 13
  },
  {
    id: "a2",
    title: "Physics Unit 1 Optics Quiz",
    subject: "Physics",
    topic: "Optics",
    questionIds: ["q5", "q8"],
    status: "Completed",
    dateAssigned: "2026-05-22",
    totalMarks: 7
  },
  {
    id: "a3",
    title: "Chemistry Chapter 3 Practice",
    subject: "Chemistry",
    topic: "Atomic Structure",
    questionIds: ["q6", "q9", "q12"],
    status: "Completed",
    dateAssigned: "2026-05-29",
    totalMarks: 6
  },
  {
    id: "a4",
    title: "Grade 8 Mathematics Algebra Check",
    subject: "Mathematics",
    topic: "Algebra",
    questionIds: ["q1", "q7"],
    status: "Completed",
    dateAssigned: "2026-06-02",
    totalMarks: 7
  },
  {
    id: "a5",
    title: "Physics Gravitation Check",
    subject: "Physics",
    topic: "Forces",
    questionIds: ["q4", "q11"],
    status: "Completed",
    dateAssigned: "2026-06-04",
    totalMarks: 4
  },
  {
    id: "a6",
    title: "Chemistry Semester Final Exam",
    subject: "Chemistry",
    topic: "Atomic Structure",
    questionIds: ["q9", "q12"],
    status: "Published",
    dateAssigned: "2026-06-08",
    totalMarks: 4
  }
];

const initialSubmissions: Submission[] = [
  // Grade 8 Division A (Average ~ 90%)
  {
    id: "sub_a1_s1",
    studentId: "student-1",
    studentName: "Aarav Sharma",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: { "q1": "(x - 2)(x - 3) = 0", "q7": "x = 5", "q2": "720 degrees", "q10": "equilateral" },
    score: 100,
    marksObtained: 13,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s1",
    studentId: "student-1",
    studentName: "Aarav Sharma",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: { "q5": "True", "q8": "Towards the normal" },
    score: 100,
    marksObtained: 7,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },
  {
    id: "sub_a3_s1",
    studentId: "student-1",
    studentName: "Aarav Sharma",
    assessmentId: "a3",
    assessmentTitle: "Chemistry Chapter 3 Practice",
    answers: { "q6": "CH4", "q9": "Electron", "q12": "Sodium and Chlorine" },
    score: 100,
    marksObtained: 6,
    totalMarks: 6,
    dateSubmitted: "2026-05-29"
  },
  {
    id: "sub_a4_s1",
    studentId: "student-1",
    studentName: "Aarav Sharma",
    assessmentId: "a4",
    assessmentTitle: "Grade 8 Mathematics Algebra Check",
    answers: { "q1": "(x - 2)(x - 3) = 0", "q7": "x = 5" },
    score: 100,
    marksObtained: 7,
    totalMarks: 7,
    dateSubmitted: "2026-06-02"
  },
  {
    id: "sub_a5_s1",
    studentId: "student-1",
    studentName: "Aarav Sharma",
    assessmentId: "a5",
    assessmentTitle: "Physics Gravitation Check",
    answers: { "q4": "Newton's Third Law", "q11": "9.8 m/s²" },
    score: 100,
    marksObtained: 4,
    totalMarks: 4,
    dateSubmitted: "2026-06-04"
  },
  {
    id: "sub_a1_s2",
    studentId: "student-2",
    studentName: "Meera Nair",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 92,
    marksObtained: 12,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s2",
    studentId: "student-2",
    studentName: "Meera Nair",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 85,
    marksObtained: 6,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },
  {
    id: "sub_a3_s2",
    studentId: "student-2",
    studentName: "Meera Nair",
    assessmentId: "a3",
    assessmentTitle: "Chemistry Chapter 3 Practice",
    answers: {},
    score: 83,
    marksObtained: 5,
    totalMarks: 6,
    dateSubmitted: "2026-05-29"
  },
  {
    id: "sub_a1_s5",
    studentId: "student-5",
    studentName: "Priya Sharma",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 92,
    marksObtained: 12,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s5",
    studentId: "student-5",
    studentName: "Priya Sharma",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 85,
    marksObtained: 6,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },

  // Grade 8 Division B (Average ~ 70%)
  {
    id: "sub_a1_s3",
    studentId: "student-3",
    studentName: "Kunal Ghosh",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 76,
    marksObtained: 10,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s3",
    studentId: "student-3",
    studentName: "Kunal Ghosh",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 71,
    marksObtained: 5,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },
  {
    id: "sub_a3_s3",
    studentId: "student-3",
    studentName: "Kunal Ghosh",
    assessmentId: "a3",
    assessmentTitle: "Chemistry Chapter 3 Practice",
    answers: {},
    score: 66,
    marksObtained: 4,
    totalMarks: 6,
    dateSubmitted: "2026-05-29"
  },
  {
    id: "sub_a1_s4",
    studentId: "student-4",
    studentName: "Rohan Patel",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 54,
    marksObtained: 7,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s4",
    studentId: "student-4",
    studentName: "Rohan Patel",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 42,
    marksObtained: 3,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },
  {
    id: "sub_a3_s4",
    studentId: "student-4",
    studentName: "Rohan Patel",
    assessmentId: "a3",
    assessmentTitle: "Chemistry Chapter 3 Practice",
    answers: {},
    score: 50,
    marksObtained: 3,
    totalMarks: 6,
    dateSubmitted: "2026-05-29"
  },

  // Grade 9 Division C (Average ~ 55% - struggling)
  {
    id: "sub_a1_s6",
    studentId: "student-6",
    studentName: "Vikram Malhotra",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 61,
    marksObtained: 8,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s6",
    studentId: "student-6",
    studentName: "Vikram Malhotra",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 57,
    marksObtained: 4,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },
  {
    id: "sub_a1_s7",
    studentId: "student-7",
    studentName: "Sneha Reddy",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 46,
    marksObtained: 6,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s7",
    studentId: "student-7",
    studentName: "Sneha Reddy",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 50,
    marksObtained: 3.5,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  },
  {
    id: "sub_a1_s8",
    studentId: "student-8",
    studentName: "Amit Patel",
    assessmentId: "a1",
    assessmentTitle: "Grade 8 Mathematics Mid-Term",
    answers: {},
    score: 54,
    marksObtained: 7,
    totalMarks: 13,
    dateSubmitted: "2026-05-15"
  },
  {
    id: "sub_a2_s8",
    studentId: "student-8",
    studentName: "Amit Patel",
    assessmentId: "a2",
    assessmentTitle: "Physics Unit 1 Optics Quiz",
    answers: {},
    score: 57,
    marksObtained: 4,
    totalMarks: 7,
    dateSubmitted: "2026-05-22"
  }
];

const initialProfiles: Record<string, UserProfile> = {
  student: {
    name: "Aarav Sharma",
    email: "student@aios.edu",
    role: "student",
    classSection: "Grade 8 - Division A",
    rollNumber: "AARAV-8A-2026",
    overallRating: "92.4%",
    topicMastery: 89
  },
  teacher: {
    name: "Ms. Anjali Sen",
    email: "teacher@aios.edu",
    role: "teacher",
    classesAssigned: ["Grade 8 - Division A", "Grade 8 - Division B", "Grade 9 - Division C"],
    subjects: ["Mathematics", "Physics", "Chemistry"],
    institution: "Apex Academy"
  },
  principal: {
    name: "Dr. Raj Mehta",
    email: "principal@aios.edu",
    role: "principal",
    institution: "Apex Academy",
    overallRating: "78.2% Avg Accuracy"
  },
  management: {
    name: "Apex Executive Board",
    email: "management@aios.edu",
    role: "management",
    institution: "Apex Academy Group",
    totalSchools: 4,
    overallRating: "+18.4% YoY Growth"
  }
};

const initialCurriculum: CurriculumTopic[] = [
  { board: "CBSE", subject: "Mathematics", chapter: "Chapter 2: Quadratic Equations", topic: "Algebra" },
  { board: "CBSE", subject: "Mathematics", chapter: "Chapter 4: Polygons", topic: "Geometry" },
  { board: "CBSE", subject: "Mathematics", chapter: "Chapter 11: Surface Areas & Volumes", topic: "Mensuration" },
  { board: "CBSE", subject: "Physics", chapter: "Chapter 3: Laws of Motion", topic: "Forces" },
  { board: "CBSE", subject: "Physics", chapter: "Chapter 9: Light Refraction", topic: "Optics" },
  { board: "CBSE", subject: "Chemistry", chapter: "Chapter 5: Carbon Compounds", topic: "Organic Compounds" },
  { board: "CBSE", subject: "Chemistry", chapter: "Chapter 2: Structure of Atom", topic: "Atomic Structure" }
];

// ────────────────────────────────────────────────────────
// DATABASE PROVIDER IMPLEMENTATION
// ────────────────────────────────────────────────────────

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [questions, setQuestions] = useState<Question[]>(() => {
    const saved = localStorage.getItem("aios_v3_questions");
    return saved ? JSON.parse(saved) : initialQuestions;
  });

  const [assessments, setAssessments] = useState<Assessment[]>(() => {
    const saved = localStorage.getItem("aios_v3_assessments");
    return saved ? JSON.parse(saved) : initialAssessments;
  });

  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const saved = localStorage.getItem("aios_v3_submissions");
    return saved ? JSON.parse(saved) : initialSubmissions;
  });

  const [profiles, setProfiles] = useState<Record<string, UserProfile>>(() => {
    const saved = localStorage.getItem("aios_v3_profiles");
    return saved ? JSON.parse(saved) : initialProfiles;
  });

  // Sync back to localstorage on changes
  useEffect(() => {
    localStorage.setItem("aios_v3_questions", JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem("aios_v3_assessments", JSON.stringify(assessments));
  }, [assessments]);

  useEffect(() => {
    localStorage.setItem("aios_v3_submissions", JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem("aios_v3_profiles", JSON.stringify(profiles));
  }, [profiles]);

  // ────────────────────────────────────────────────────────
  // FUNCTIONS & ACTIONS
  // ────────────────────────────────────────────────────────

  // Question CRUD
  const addQuestion = (qData: Omit<Question, "id">) => {
    const newId = "q_" + Date.now();
    const newQ: Question = { ...qData, id: newId };
    setQuestions((prev) => [...prev, newQ]);
    return newQ;
  };

  const updateQuestion = (id: string, updatedFields: Partial<Question>) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...updatedFields } : q))
    );
  };

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  // Assessment actions
  const addAssessment = (aData: Omit<Assessment, "id" | "totalMarks">) => {
    const newId = "a_" + Date.now();
    
    // Calculate total marks based on question mappings
    const calculatedMarks = aData.questionIds.reduce((acc, qId) => {
      const match = questions.find((q) => q.id === qId);
      return acc + (match ? match.marks : 0);
    }, 0);

    const newA: Assessment = { ...aData, id: newId, totalMarks: calculatedMarks };
    setAssessments((prev) => [...prev, newA]);
    return newA;
  };

  const updateAssessment = (id: string, updatedFields: Partial<Assessment>) => {
    setAssessments((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const merged = { ...a, ...updatedFields };
          // Re-calculate marks in case questionIds changed
          if (updatedFields.questionIds) {
            merged.totalMarks = updatedFields.questionIds.reduce((acc, qId) => {
              const match = questions.find((q) => q.id === qId);
              return acc + (match ? match.marks : 0);
            }, 0);
          }
          return merged;
        }
        return a;
      })
    );
  };

  const deleteAssessment = (id: string) => {
    setAssessments((prev) => prev.filter((a) => a.id !== id));
  };

  const publishAssessment = (id: string) => {
    updateAssessment(id, { status: "Published" });
  };

  // Student Assessment Submit & Auto Evaluation
  const submitAssessment = (studentId: string, assessmentId: string, answers: Record<string, string>) => {
    const test = assessments.find((a) => a.id === assessmentId);
    if (!test) throw new Error("Assessment not found");

    let obtainedMarks = 0;
    let totalMarks = 0;

    test.questionIds.forEach((qId) => {
      const q = questions.find((item) => item.id === qId);
      if (q) {
        totalMarks += q.marks;
        const studentAns = answers[qId] ? answers[qId].trim().toLowerCase() : "";
        const correctAns = q.correctAnswer ? q.correctAnswer.trim().toLowerCase() : "";
        if (studentAns === correctAns) {
          obtainedMarks += q.marks;
        }
      }
    });

    const finalPct = totalMarks > 0 ? Math.round((obtainedMarks / totalMarks) * 100) : 0;
    const studentProf = profiles.student;

    const newSub: Submission = {
      id: "sub_" + Date.now(),
      studentId,
      studentName: studentProf?.name || "Aarav Sharma",
      assessmentId,
      assessmentTitle: test.title,
      answers,
      score: finalPct,
      marksObtained: obtainedMarks,
      totalMarks,
      dateSubmitted: new Date().toISOString().split("T")[0]
    };

    setSubmissions((prev) => [...prev, newSub]);

    // Update assessment status to Completed in view state
    setAssessments((prev) =>
      prev.map((a) => (a.id === assessmentId ? { ...a, status: "Completed" as const } : a))
    );

    // Update Student Overall Mastery Stats
    const studentSubmissions = [...submissions, newSub].filter((sub) => sub.studentId === studentId);
    const avgScoreSum = studentSubmissions.reduce((acc, s) => acc + s.score, 0);
    const calculatedAvg = Math.round(avgScoreSum / studentSubmissions.length);

    setProfiles((prev) => ({
      ...prev,
      student: {
        ...prev.student,
        overallRating: `${calculatedAvg}%`,
        topicMastery: Math.min(Math.round(calculatedAvg * 0.85 + 10), 100)
      }
    }));

    return newSub;
  };

  // CSV Marks Import with full validations
  const importCSV = (csvText: string, assessmentId: string): CSVImportResult => {
    const test = assessments.find((a) => a.id === assessmentId);
    if (!test) return { success: false, importedCount: 0, errors: ["Target assessment does not exist."] };

    const lines = csvText.split("\n");
    const errors: string[] = [];
    let importedCount = 0;
    const newSubmissions: Submission[] = [];

    // Simple parsing rows
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const cleanLine = line.trim();
      if (!cleanLine) return; // skip blank lines
      
      const columns = cleanLine.split(",");
      if (columns.length < 3) {
        errors.push(`Row ${lineNum}: Missing columns (Required: Student Name, Roll Number, Marks Obtained).`);
        return;
      }

      const name = columns[0].trim();
      const roll = columns[1].trim();
      const marksVal = parseInt(columns[2].trim());

      if (!name || !roll) {
        errors.push(`Row ${lineNum}: Invalid name or roll values.`);
        return;
      }

      if (isNaN(marksVal) || marksVal < 0 || marksVal > test.totalMarks) {
        errors.push(`Row ${lineNum}: Marks obtained (${columns[2]}) must be a valid number between 0 and assessment total (${test.totalMarks}).`);
        return;
      }

      // Check duplicate check within this import
      const isLocalDuplicate = newSubmissions.some((s) => s.studentId === roll);
      // Check existing submission in DB for this assessment
      const isExistingDuplicate = submissions.some((s) => s.assessmentId === assessmentId && (s.studentId === roll || s.studentId === ("student_" + roll)));
      
      if (isLocalDuplicate || isExistingDuplicate) {
        errors.push(`Row ${lineNum}: Duplicate score detected for student ID ${roll}. Duplicate imports blocked.`);
        return;
      }

      const scorePct = Math.round((marksVal / test.totalMarks) * 100);
      const studentId = "student_" + roll;

      newSubmissions.push({
        id: "sub_csv_" + Date.now() + "_" + idx,
        studentId,
        studentName: name,
        assessmentId,
        assessmentTitle: test.title,
        answers: {}, // CSV upload does not possess granular MCQ answers
        score: scorePct,
        marksObtained: marksVal,
        totalMarks: test.totalMarks,
        dateSubmitted: new Date().toISOString().split("T")[0]
      });

      importedCount++;
    });

    if (newSubmissions.length > 0) {
      setSubmissions((prev) => [...prev, ...newSubmissions]);
      // Update assessment state to completed since marks are imported
      setAssessments((prev) =>
        prev.map((a) => (a.id === assessmentId ? { ...a, status: "Completed" as const } : a))
      );
    }

    return {
      success: errors.length === 0 && importedCount > 0,
      importedCount,
      errors
    };
  };

  // Editable profiles updates
  const updateProfile = (role: "student" | "teacher" | "principal" | "management", updatedData: Partial<UserProfile>) => {
    setProfiles((prev) => ({
      ...prev,
      [role]: { ...prev[role], ...updatedData }
    }));
  };

  // Compute Weak/Moderate/Strong Topics Dynamically based on assessment grades
  const getStudentWeakTopics = (studentId: string) => {
    const studentSubs = submissions.filter((s) => s.studentId === studentId);
    
    // Default fallback in case no exams taken
    if (studentSubs.length === 0) {
      return {
        strong: ["Geometry"],
        moderate: ["Mensuration"],
        weak: ["Algebra"]
      };
    }

    const topicScores: Record<string, { total: number; count: number }> = {};
    
    studentSubs.forEach((sub) => {
      const test = assessments.find((a) => a.id === sub.assessmentId);
      const topicName = test ? test.topic : "Algebra";
      
      if (!topicScores[topicName]) {
        topicScores[topicName] = { total: 0, count: 0 };
      }
      topicScores[topicName].total += sub.score;
      topicScores[topicName].count += 1;
    });

    const strong: string[] = [];
    const moderate: string[] = [];
    const weak: string[] = [];

    // Category sorting
    Object.keys(topicScores).forEach((topic) => {
      const avg = Math.round(topicScores[topic].total / topicScores[topic].count);
      if (avg >= 75) {
        strong.push(topic);
      } else if (avg >= 50) {
        moderate.push(topic);
      } else {
        weak.push(topic);
      }
    });

    // Populate defaults in case topic records are sparse
    if (strong.length === 0) strong.push("Geometry");
    if (moderate.length === 0) moderate.push("Mensuration");
    if (weak.length === 0) weak.push("Algebra");

    return { strong, moderate, weak };
  };

  // Compute performance trends based on historical submissions
  const getStudentPerformanceTrends = (studentId: string) => {
    const studentSubs = submissions.filter((s) => s.studentId === studentId);
    
    if (studentSubs.length === 0) {
      return [
        { label: "Mar", score: 65 },
        { label: "Apr", score: 78 },
        { label: "May", score: 84.5 }
      ];
    }

    // Sort submissions by date
    const sorted = [...studentSubs].sort((a, b) => a.dateSubmitted.localeCompare(b.dateSubmitted));
    
    return sorted.map((sub) => ({
      label: sub.assessmentTitle.length > 12 ? sub.assessmentTitle.substring(0, 10) + "..." : sub.assessmentTitle,
      score: sub.score
    }));
  };

  return (
    <DatabaseContext.Provider
      value={{
        questions,
        assessments,
        submissions,
        profiles,
        curriculum: initialCurriculum,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        addAssessment,
        updateAssessment,
        deleteAssessment,
        publishAssessment,
        submitAssessment,
        importCSV,
        updateProfile,
        getStudentWeakTopics,
        getStudentPerformanceTrends
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (context === undefined) {
    throw new Error("useDatabase must be used within a DatabaseProvider");
  }
  return context;
};
