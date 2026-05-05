import { useMemo, useState } from "react";

const initialForm = {
  fullName: "",
  rollNumber: "",
  email: "",
  program: "",
  year: "1"
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [errors, setErrors] = useState({});

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return students;
    }

    return students.filter((student) => {
      return (
        student.fullName.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.program.toLowerCase().includes(query)
      );
    });
  }, [search, students]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!form.rollNumber.trim()) {
      nextErrors.rollNumber = "Roll number is required.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.program.trim()) {
      nextErrors.program = "Program is required.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStudents((current) => [
      {
        id: crypto.randomUUID(),
        ...form,
        registeredAt: new Date().toLocaleDateString()
      },
      ...current
    ]);

    setForm(initialForm);
  };

  const removeStudent = (studentId) => {
    setStudents((current) => current.filter((student) => student.id !== studentId));
  };

  return (
    <div className="page-shell">
      <header className="hero">
        <p className="eyebrow">College Portal!!</p>
        <h1>Student Registration Desk</h1>
        <p className="hero-copy">
          Register learners, track entries, and quickly search the roster from one place.
        </p>
      </header>

      <section className="layout-grid">
        <article className="panel form-panel">
          <h2>Add Student</h2>
          <form onSubmit={handleSubmit} noValidate>
            <label>
              Full Name
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="e.g. Aisha Khan"
              />
              {errors.fullName ? <span className="error">{errors.fullName}</span> : null}
            </label>

            <label>
              Roll Number
              <input
                name="rollNumber"
                value={form.rollNumber}
                onChange={handleChange}
                placeholder="e.g. CSE-2026-014"
              />
              {errors.rollNumber ? <span className="error">{errors.rollNumber}</span> : null}
            </label>

            <label>
              Email
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@college.edu"
              />
              {errors.email ? <span className="error">{errors.email}</span> : null}
            </label>

            <label>
              Program
              <input
                name="program"
                value={form.program}
                onChange={handleChange}
                placeholder="B.Tech CSE"
              />
              {errors.program ? <span className="error">{errors.program}</span> : null}
            </label>

            <label>
              Year
              <select name="year" value={form.year} onChange={handleChange}>
                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
                <option value="3">Year 3</option>
                <option value="4">Year 4</option>
              </select>
            </label>

            <button type="submit">Register Student</button>
          </form>
        </article>

        <article className="panel list-panel">
          <div className="panel-header">
            <h2>Registered Students</h2>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, roll no, email, or program"
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Roll No.</th>
                  <th>Program</th>
                  <th>Year</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      No students found. Add a record to begin.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <strong>{student.fullName}</strong>
                        <span className="sub-row">{student.email}</span>
                      </td>
                      <td>{student.rollNumber}</td>
                      <td>{student.program}</td>
                      <td>Year {student.year}</td>
                      <td>{student.registeredAt}</td>
                      <td>
                        <button
                          className="danger"
                          type="button"
                          onClick={() => removeStudent(student.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  );
}

export default App;
