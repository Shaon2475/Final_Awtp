import { useContext, useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import Notification from "./components/Notification";
import { StudentContext } from "./context/StudentContext";

function App() {
  // Data now comes from context, not from this file
  const { loading, visibleStudents } = useContext(StudentContext);
  const [message, setMessage] = useState(""); // success notification text

  // Update browser tab title
  useEffect(() => {
    document.title = `Dashboard (${visibleStudents.length} Students)`;
  }, [visibleStudents.length]);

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
      />

      {!loading && <AddStudentForm onSuccess={setMessage} />}

      <div className="toolbar">
        <SearchBar />
        <SortControls />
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
            />
          ))}
        </main>
      )}

      {message && (
        <Notification message={message} onClose={() => setMessage("")} />
      )}
    </div>
  );
}

export default App;