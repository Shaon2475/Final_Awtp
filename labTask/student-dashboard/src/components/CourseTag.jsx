import PropTypes from "prop-types";


function CourseTag({ courseName, color }) {
  return <span className={`course-tag tag-${color}`}>{courseName}</span>;
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.oneOf(["pink", "sky", "saffron", "mint"]),
};


CourseTag.defaultProps = {
  color: "sky",
};

export default CourseTag;
