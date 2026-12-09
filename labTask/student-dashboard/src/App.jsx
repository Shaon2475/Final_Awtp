import { useState, useEffect } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";

const studentData = [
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
  const [students, setStudents] = useState([]);  
  const [loading, setLoading] = useState(true); 
  const [searchText, setSearchText] = useState("");
  const [sortType, setSortType] = useState("default");
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const text = searchText.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(text) ||
      student.major.toLowerCase().includes(text)
  );

  const visibleStudents = [...filteredStudents];
  if (sortType === "name") {
    visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === "gpa") {
    visibleStudents.sort((a, b) => b.gpa - a.gpa);
  }

  useEffect(() => {
    document.title = `Dashboard (${visibleStudents.length} Students)`;
  }, [visibleStudents.length]);

  function handleToggleFavorite(id) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  const averageGpa =
    visibleStudents.length === 0
      ? "0.00"
      : (
          visibleStudents.reduce((sum, s) => sum + s.gpa, 0) /
          visibleStudents.length
        ).toFixed(2);

  return (
    <div className="page" id="top">
      <DashboardHeader
        title="Class Board"
        tagline="Who is enrolled, and what they are studying."
        links={["Students", "Courses", "Reports"]}
        favoriteCount={favoriteIds.length}
      />

      <div className="toolbar">
        <SearchBar value={searchText} onChange={setSearchText} />
        <SortControls sortType={sortType} onSortChange={setSortType} />
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      )}

      {!loading && (
        <section className="summary">
          <StatBadge label="Students" value={visibleStudents.length} />
          <StatBadge label="Average GPA" value={averageGpa} />
          <StatBadge label="Credits" value={90} />
        </section>
      )}

      {!loading && visibleStudents.length === 0 && (
        <p className="empty-message">No students found.</p>
      )}

      {!loading && visibleStudents.length > 0 && (
        <main className="card-grid">
          {visibleStudents.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              courses={student.courses}
              isFavorite={favoriteIds.includes(student.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </main>
      )}
    </div>
  );
}

export default App;
