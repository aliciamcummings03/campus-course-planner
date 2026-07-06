// Sample data so the app isn't empty the first time it loads.
// Due dates are set relative to whatever "today" is, so the upcoming
// and overdue sections always have something in them for the demo.

function daysFromNow(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  // format as YYYY-MM-DD in local time
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export const sampleClasses = [
  {
    id: "c1",
    name: "Intro to Software Development",
    code: "SDEV 120",
    professor: "Prof. Whitfield",
    credits: 3,
    schedule: "Mon/Wed 10:00-11:15 AM",
    location: "Tech Building 214",
    grade: "A-",
  },
  {
    id: "c2",
    name: "Database Fundamentals",
    code: "DBMS 110",
    professor: "Prof. Osborne",
    credits: 3,
    schedule: "Tue/Thu 1:00-2:15 PM",
    location: "Tech Building 108",
    grade: "B+",
  },
  {
    id: "c3",
    name: "English Composition",
    code: "ENGL 111",
    professor: "Prof. Delgado",
    credits: 3,
    schedule: "Online (asynchronous)",
    location: "Online",
    grade: "A",
  },
  {
    id: "c4",
    name: "College Algebra",
    code: "MATH 136",
    professor: "Prof. Han",
    credits: 3,
    schedule: "Mon/Wed/Fri 9:00-9:50 AM",
    location: "Main Hall 121",
    grade: "B",
  },
  {
    id: "c5",
    name: "Fundamentals of Public Speaking",
    code: "COMM 101",
    professor: "Prof. Brooks",
    credits: 3,
    schedule: "Thu 6:00-8:45 PM",
    location: "Liberal Arts 302",
    grade: "A-",
  },
];

export const sampleAssignments = [
  {
    id: "a1",
    classId: "c4",
    title: "Quiz 3 corrections",
    type: "Quiz",
    dueDate: daysFromNow(-2),
    status: "Not Started",
    notes: "Redo the two factoring problems I missed for half credit back.",
  },
  {
    id: "a2",
    classId: "c2",
    title: "Discussion post: normalization",
    type: "Assignment",
    dueDate: daysFromNow(-1),
    status: "In Progress",
    notes: "Reply to at least two classmates.",
  },
  {
    id: "a3",
    classId: "c1",
    title: "React component practice",
    type: "Assignment",
    dueDate: daysFromNow(2),
    status: "In Progress",
    notes: "Build three small components and pass props between them.",
  },
  {
    id: "a4",
    classId: "c2",
    title: "SQL table design assignment",
    type: "Assignment",
    dueDate: daysFromNow(4),
    status: "Not Started",
    notes: "Design tables for the campus bookstore scenario from ch. 5.",
  },
  {
    id: "a5",
    classId: "c3",
    title: "Essay rough draft",
    type: "Assignment",
    dueDate: daysFromNow(6),
    status: "In Progress",
    notes: "At least 900 words, submit through the class portal.",
  },
  {
    id: "a6",
    classId: "c4",
    title: "Algebra quiz 4",
    type: "Quiz",
    dueDate: daysFromNow(7),
    status: "Not Started",
    notes: "Covers quadratic equations, sections 4.1-4.3.",
  },
  {
    id: "a7",
    classId: "c5",
    title: "Speech outline",
    type: "Assignment",
    dueDate: daysFromNow(9),
    status: "Not Started",
    notes: "Persuasive speech - three main points plus two cited sources.",
  },
  {
    id: "a8",
    classId: "c4",
    title: "Midterm exam",
    type: "Exam",
    dueDate: daysFromNow(12),
    status: "Not Started",
    notes: "In class, one page of handwritten notes allowed.",
  },
  {
    id: "a9",
    classId: "c1",
    title: "Group project proposal",
    type: "Project",
    dueDate: daysFromNow(14),
    status: "Not Started",
    notes: "One page describing our app idea. Meet with group Tuesday.",
  },
  {
    id: "a10",
    classId: "c2",
    title: "SELECT query practice problems",
    type: "Assignment",
    dueDate: daysFromNow(-4),
    status: "Complete",
    notes: "",
  },
  {
    id: "a11",
    classId: "c5",
    title: "Speech #1: introduce a classmate",
    type: "Project",
    dueDate: daysFromNow(-7),
    status: "Complete",
    notes: "Got 92/100, need better eye contact next time.",
  },
  {
    id: "a12",
    classId: "c3",
    title: "Syllabus quiz",
    type: "Quiz",
    dueDate: daysFromNow(-10),
    status: "Complete",
    notes: "",
  },
];
