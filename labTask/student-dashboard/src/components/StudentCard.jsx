import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";


function StudentCard({ name, id, avatar, gpa, major, courses }) {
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
      </div>

      {/* StatBadge reused inside the card */}
      <div className="stat-row">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      {/* CourseTag reused once for every course */}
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
};

StudentCard.defaultProps = {
  courses: [],
};

export default StudentCard;
