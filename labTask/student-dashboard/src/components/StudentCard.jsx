import { useState } from "react";
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses = [],
  isFavorite = false,
  onToggleFavorite,
}) {
  // The card remembers its own heart state
  const [liked, setLiked] = useState(isFavorite);

  function handleHeartClick() {
    setLiked(!liked);      // change the icon + color
    onToggleFavorite(id);  // tell App (state lifting)
  }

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
          className={liked ? "fav-button active" : "fav-button"}
          onClick={handleHeartClick}
          aria-pressed={liked}
          aria-label="Toggle favorite"
        >
          {liked ? "♥" : "♡"}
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
  isFavorite: PropTypes.bool,
  onToggleFavorite: PropTypes.func.isRequired,
};

export default StudentCard;