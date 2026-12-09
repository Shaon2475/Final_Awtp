import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";

// Our fake data. Later labs will fetch this from a server.
const students = [
  {
    id: 1001,
    name: "Amina Rahman",
    avatar: "/avatars/amina.svg",
    gpa: 3.8,
    major: "Computer Science",
    courses: [
      { name: "React Basics", color: "sky" },
      { name: "Databases", color: "saffron" },
      { name: "Algorithms", color: "pink" },
    ],
  },
  {
    id: 1002,
    name: "Tanvir Hasan",
    avatar: "/avatars/tanvir.svg",
    gpa: 3.4,
    major: "Software Engineering",
    courses: [
      { name: "Web Design", color: "mint" },
      { name: "React Basics", color: "sky" },
    ],
  },
  {
    id: 1003,
    name: "Nusrat Jahan",
    avatar: "/avatars/nusrat.svg",
    gpa: 3.9,
    major: "Data Science",
    courses: [
      { name: "Statistics", color: "pink" },
      { name: "Python", color: "mint" },
      { name: "Databases", color: "saffron" },
    ],
  },
  {
    id: 1004,
    name: "Rafi Ahmed",
    avatar: "/avatars/rafi.svg",
    gpa: 3.1,
    major: "Information Technology",
    courses: [
      { name: "Networking", color: "sky" },
      { name: "Web Design", color: "mint" },
    ],
  },
];

function App() {
  // A little math for the summary badges
  const totalStudents = students.length;
  const averageGpa = (
    students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents
  ).toFixed(2);

  return (
    <div className="page" id="top">
      <DashboardHeader
        title="Class Board"
        tagline="Who is enrolled, and what they are studying."
        links={["Students", "Courses", "Reports"]}
      />

      {/* StatBadge reused a second time (summary area) */}
      <section className="summary">
        <StatBadge label="Students" value={totalStudents} />
        <StatBadge label="Average GPA" value={averageGpa} />
        <StatBadge label="Credits" value={90} />
      </section>

      <main className="card-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
            courses={student.courses}
          />
        ))}
      </main>
    </div>
  );
}

export default App;