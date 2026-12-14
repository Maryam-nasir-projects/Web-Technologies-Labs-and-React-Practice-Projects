
import { useState, useEffect } from "react";

function CourseExplorer() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const [priceFilter, setPriceFilter] = useState("All");
  const [seconds, setSeconds] = useState(0);

  // Fetch courses from server
  useEffect(() => {
    setLoading(true);
    setError("");

    fetch("/courses")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load courses");
        }
        return res.json();
      })
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tries]);

  // Timer with cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Computed filtered courses
  const filteredCourses = courses.filter((course) => {
    if (priceFilter === "Free") {
      return course.price === 0;
    }

    if (priceFilter === "Paid") {
      return course.price > 0;
    }

    return true;
  });

  // Computed total
  const totalCourses = filteredCourses.length;

  // Loading page
  if (loading) {
    return <h2>Loading courses...</h2>;
  }

  // Error page
  if (error) {
    return (
      <div>
        <h2>Something went wrong!</h2>
        <p>{error}</p>

        <button onClick={() => setTries((t) => t + 1)}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Course Explorer</h1>

      <button onClick={() => setTries((t) => t + 1)}>
        Refresh Courses
      </button>

      <p>Time on page: {seconds} seconds</p>

      <label htmlFor="price-filter">Filter by price: </label>

      <select
        id="price-filter"
        value={priceFilter}
        onChange={(e) => setPriceFilter(e.target.value)}
      >
        <option value="All">All Courses</option>
        <option value="Free">Free Courses</option>
        <option value="Paid">Paid Courses</option>
      </select>

      <h3>{totalCourses} courses available</h3>

      {filteredCourses.length === 0 ? (
        <p>No courses found.</p>
      ) : (
        filteredCourses.map((course) => (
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
    </div>
  );
}

export default CourseExplorer;
