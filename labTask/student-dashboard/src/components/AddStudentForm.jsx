import { useState, useContext } from "react";
import PropTypes from "prop-types";
import { StudentContext } from "../context/StudentContext";

const emptyForm = { name: "", id: "", major: "", gpa: "", courses: "" };

const fields = [
  { name: "name", label: "Full Name", placeholder: "e.g. Sadia Islam" },
  { name: "id", label: "Student ID", placeholder: "e.g. 1005" },
  { name: "major", label: "Major", placeholder: "e.g. Physics" },
  { name: "gpa", label: "GPA (0 - 4.0)", placeholder: "e.g. 3.5" },
  { name: "courses", label: "Courses (comma separated)", placeholder: "React, Python, Math" },
];

const tagColors = ["sky", "saffron", "pink", "mint"];

function AddStudentForm({ onSuccess }) {
  const { students, addStudent } = useContext(StudentContext);
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // runs on every key press
  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  }

  // returns an object like { name: "Name is required." }
  function validate() {
    const newErrors = {};

    if (values.name.trim() === "") {
      newErrors.name = "Name is required.";
    }

    if (values.id.trim() === "") {
      newErrors.id = "Student ID is required.";
    } else if (!/^\d+$/.test(values.id.trim())) {
      newErrors.id = "ID must contain numbers only.";
    } else if (students.some((s) => s.id === Number(values.id))) {
      newErrors.id = "This ID is already used.";
    }

    const gpa = Number(values.gpa);
    if (values.gpa.trim() === "" || isNaN(gpa) || gpa < 0 || gpa > 4) {
      newErrors.gpa = "GPA must be a number between 0 and 4.0.";
    }

    if (values.major.trim() === "") {
      newErrors.major = "Major is required.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop page reload

    const newErrors = validate();
    setErrors(newErrors);

    // if there is any error, stop here
    if (Object.keys(newErrors).length > 0) return;

    // "React, Python" -> [{name:"React", color:"sky"}, {name:"Python", color:"saffron"}]
    const courses = values.courses
      .split(",")
      .map((course) => course.trim())
      .filter((course) => course !== "")
      .map((course, index) => ({
        name: course,
        color: tagColors[index % tagColors.length],
      }));

    const name = values.name.trim();

    addStudent({
      id: Number(values.id),
      name: name,
      avatar: "/avatars/default.svg",
      gpa: Number(values.gpa),
      major: values.major.trim(),
      courses: courses,
    });

    setValues(emptyForm); // reset the form
    onSuccess(`${name} was added successfully!`);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Add a Student</h2>

      {fields.map((field) => (
        <div className="form-field" key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type="text"
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={handleChange}
            className={errors[field.name] ? "invalid" : ""}
          />
          {errors[field.name] && (
            <p className="error-text">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <button className="submit-button" type="submit">
        Add Student
      </button>
    </form>
  );
}

AddStudentForm.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};

export default AddStudentForm;