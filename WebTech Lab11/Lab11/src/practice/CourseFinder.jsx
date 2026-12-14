
import { useState, useEffect } from "react";

function CourseFinder() {
  const [category, setCategory] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Web",
    "Programming",
    "Data",
    "Design"
  ];

  // Fetch courses from server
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
          throw new Error("Server said " + res.status);
        }

        return res.json();
      })
      .then((data) => {
        setCourses(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  // Calculate totals (not stored in state)
  const totalCourses = courses.length;

  const totalHours = courses.reduce(
    (total, course) => total + course.hours,
    0
  );

  return (
    <div>
      <h2>Course Finder</h2>

      {/* Category Filter Buttons */}
      <div className="category-filters">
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

      {/* Loading */}
      {loading && <p>Loading courses...</p>}

      {/* Error */}
      {error && <p>Error: {error}</p>}

      {/* Course Cards */}
      {!loading && !error && (
        <>
          <div className="course-list">
            {courses.map((course) => (
              <div className="card" key={course.id}>
                <h3>{course.title}</h3>

                <p>Category: {course.category}</p>

                <p>Hours: {course.hours}</p>

                <p>
                  {course.price === 0
                    ? "Free"
                    : `Rs ${course.price}`}
                </p>
              </div>
            ))}
          </div>

          {courses.length === 0 && (
            <p>No courses found.</p>
          )}

          {/* Computed Totals */}
          <h3>
            {totalCourses} courses, {totalHours} hours in total
          </h3>
        </>
      )}
    </div>
  );
}

export default CourseFinder;
