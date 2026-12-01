export interface CourseProgram {
  id: string;
  title: string;
  level: string;
  ageNote: string;
  summary: string;
  methodology: string;
  highlights: string[];
  accent: "blue" | "yellow";
}

export const academicPrograms: CourseProgram[] = [
  {
    id: "playgroup",
    title: "Playgroup / Foundation",
    level: "Early Childhood",
    ageNote: "Age criteria: Confirm at campus office",
    summary:
      "A warm, gentle first step into school life designed to help toddlers feel secure, happy, and curious through sensory play and guided social interaction.",
    methodology: "Play-way & sensory exploration",
    highlights: [
      "Safe indoor & outdoor play-zone activities",
      "Rhymes, storytelling, and music",
      "Motor-skill building with blocks and clay",
      "Gentle social-emotional bonding",
    ],
    accent: "yellow",
  },
  {
    id: "nursery",
    title: "Nursery",
    level: "Pre-Primary",
    ageNote: "Age criteria: Confirm at campus office",
    summary:
      "Introduces foundational language, numbers, colors, and shapes through interactive concept books, multimedia visuals, and joyful classroom routines.",
    methodology: "Activity-based concept learning",
    highlights: [
      "Pre-reading & phonetic awareness",
      "Number recognition & sorting games",
      "Creative painting, craft, and group play",
      "Audio-visual smart classroom sessions",
    ],
    accent: "blue",
  },
  {
    id: "lkg",
    title: "Lower Kindergarten (LKG)",
    level: "Kindergarten",
    ageNote: "Age criteria: Confirm at campus office",
    summary:
      "Builds early literacy, numeracy, and environmental awareness while nurturing curiosity, communication skills, and self-confidence.",
    methodology: "Interactive & experiential learning",
    highlights: [
      "Early reading, writing, and vocabulary",
      "Foundational math concepts with hands-on aids",
      "Stage exposure through rhymes & celebrations",
      "Yoga, basic sports, and teamwork",
    ],
    accent: "yellow",
  },
  {
    id: "ukg",
    title: "Upper Kindergarten (UKG)",
    level: "Kindergarten",
    ageNote: "Age criteria: Confirm at campus office",
    summary:
      "Prepares young learners smoothly for formal primary schooling with structured reading, writing, logical thinking, and creative expression.",
    methodology: "Concept clarity & readiness focus",
    highlights: [
      "Fluent sentence formation & comprehension",
      "Early arithmetic & problem-solving",
      "Science discovery & computer familiarity",
      "Confidence building via cultural activities",
    ],
    accent: "blue",
  },
  {
    id: "primary",
    title: "Primary Classes (I – V)",
    level: "Primary School",
    ageNote: "Classes I to V (confirm age criteria at campus office)",
    summary:
      "Extends Shamrock's caring, concept-first approach into structured primary academics, balancing core subjects with labs, technology, and co-curricular growth.",
    methodology: "Progressive, concept-driven instruction",
    highlights: [
      "Core languages, mathematics & environmental studies",
      "Computer & science discovery room sessions",
      "Regular parent-teacher collaboration & updates",
      "Balanced sports, yoga, arts & cultural events",
    ],
    accent: "blue",
  },
  {
    id: "middle",
    title: "Middle School (VI – VIII)",
    level: "Middle School",
    ageNote: "Classes VI to VIII (confirm admission details at campus office)",
    summary:
      "Strengthens analytical thinking, subject depth, and independent study habits across Science, Mathematics, Languages, and Social Studies.",
    methodology: "Concept mastery & analytical inquiry",
    highlights: [
      "Structured Science, Mathematics & Social Studies",
      "Hands-on computer & science lab practicals",
      "Communication, debates & stage participation",
      "Regular assessments and guided academic mentoring",
    ],
    accent: "yellow",
  },
  {
    id: "high-school",
    title: "High School (IX – X)",
    level: "High School",
    ageNote: "Classes IX & X (confirm board & admission details at campus office)",
    summary:
      "Prepares secondary students for Class X board readiness with disciplined subject mastery, practical lab work, and focused academic guidance.",
    methodology: "Board-focused conceptual & problem-solving rigor",
    highlights: [
      "Comprehensive coverage of core secondary subjects",
      "Science & computer laboratory practical sessions",
      "Practice tests, doubt-clearing & exam readiness",
      "Balanced co-curriculars, yoga & student leadership",
    ],
    accent: "blue",
  },
];

export const teachingApproach = [
  {
    title: "Play-Way & Concept Clarity",
    description:
      "Children learn best when they understand 'why' and 'how' through hands-on activities, stories, and structured concept books.",
  },
  {
    title: "Audio-Visual Multimedia Learning",
    description:
      "Smart classrooms, projectors, and touch-screen corners turn abstract ideas into memorable visual experiences.",
  },
  {
    title: "Individual Attention & Care",
    description:
      "Teachers observe each child's pace and learning style, providing encouraging, non-partisan guidance.",
  },
  {
    title: "Continuous Co-Curricular Balance",
    description:
      "Daily blend of academics, creative arts, yoga, outdoor play, and cultural expression for complete development.",
  },
];
