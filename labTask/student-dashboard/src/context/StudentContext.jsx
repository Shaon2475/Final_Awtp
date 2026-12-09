import { createContext, useState, useEffect } from "react";
import PropTypes from "prop-types";

export const StudentContext = createContext();

// Pretend server data (used only the first time)
const seedStudents = [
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

// Read students from localStorage (returns null if nothing saved)
function loadSavedStudents() {
  try {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    return null;
  }
}

export function StudentProvider({ children }) {
  // ---------- State ----------
  const [students, setStudents] = useState(() => loadSavedStudents() || []);
  // if we already have saved students, no need to show the spinner
  const [loading, setLoading] = useState(() => loadSavedStudents() === null);
  const [searchText, setSearchText] = useState("");
  const [sortType, setSortType] = useState("default");
  const [favoriteIds, setFavoriteIds] = useState([]);

  // ---------- Fake API fetch (only if nothing was saved) ----------
  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setStudents(seedStudents);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // ---------- Save students to localStorage whenever they change ----------
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, loading]);

  // ---------- Search + sort ----------
  const text = searchText.trim().toLowerCase();
  const visibleStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(text) ||
      student.major.toLowerCase().includes(text)
  );

  if (sortType === "name") {
    visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === "gpa") {
    visibleStudents.sort((a, b) => b.gpa - a.gpa);
  }

  // ---------- Actions ----------
  function toggleFavorite(id) {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  }

  function addStudent(newStudent) {
    setStudents([...students, newStudent]);
  }

  function removeStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
    setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
  }

  // Everything other components can use
  const value = {
    students,
    loading,
    searchText,
    setSearchText,
    sortType,
    setSortType,
    favoriteIds,
    toggleFavorite,
    visibleStudents,
    addStudent,
    removeStudent,
  };

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};