import { useContext } from "react";
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { StudentContext } from "../context/StudentContext";

function StudentCard({ name, id, avatar, gpa, major, courses = [] }) {
  // favorite + remove now come from context (no props needed)
  const { favoriteIds, toggleFavorite, removeStudent } =
    useContext(StudentContext);
  const isFavorite = favoriteIds.includes(id);

  return (
    <article className="student-card">
      <div className="card-top">
        <img className="avatar" src={avatar} alt={name} />
        <div>
          <h3 className="student-name">{name}</h3>
          <p className="student-meta">
            {major} · ID {id}
          </p>
        </div>

        <button
          className={isFavorite ? "fav-button active" : "fav-button"}
          onClick={() => toggleFavorite(id)}
          aria-pressed={isFavorite}
          aria-label="Toggle favorite"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="stat-row">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      <div className="tag-row">
        {courses.map((course) => (
          <CourseTag
            key={course.name}
            courseName={course.name}
            color={course.color}
          />
        ))}
      </div>

      <div className="card-footer">
        <button className="remove-button" onClick={() => removeStudent(id)}>
          Remove student
        </button>
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
    })
  ),
};

export default StudentCard;