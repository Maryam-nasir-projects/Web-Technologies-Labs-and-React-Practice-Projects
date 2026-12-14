
import { useState, useEffect } from "react";

function CourseFinder() {
  const [category, setCategory] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  const categories = [
    "All",
    "Web",
    "Programming",
    "Data",
    "Design"
  ];

  useEffect(() => {
    setLoading(true);
    setError("");

    const url =
      category === "All"
        ? "/courses"
        : `/courses?category=${encodeURIComponent(category)}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load courses");
        }
        return res.json();
      })
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));

  }, [category, tries]);

  const totalCourses = courses.length;

  const totalHours = courses.reduce(
    (total, course) => total + course.hours,
    0
  );

  return (
    <div>
      <h1>Course Finder</h1>

      <div>
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "chip on" : "chip"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && <p>Loading courses...</p>}

      {error && (
        <>
          <p>{error}</p>
          <button onClick={() => setTries((t) => t + 1)}>
            Try again
          </button>
        </>
      )}

      {!loading && !error && (
        <>
          <p>
            {totalCourses} courses, {totalHours} hours in total
          </p>

          {courses.length === 0 ? (
            <p>No courses found.</p>
          ) : (
            courses.map((course) => (
              <div className="card" key={course.id}>
                <h3>{course.title}</h3>
                <p>Category: {course.category}</p>
                <p>Hours: {course.hours}</p>
                <p>
                  {course.price === 0
                    ? "Free"
                    : `Rs. ${course.price}`}
                </p>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default CourseFinder;
