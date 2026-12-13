
const bakeryProducts = [
  { id: 1, name: "Brownies", price: 450, inStock: true, left: 12, description: "Fudgy, with cocoa and walnuts." },
  { id: 2, name: "Nankhatai", price: 350, inStock: true, left: 8, description: "Traditional, buttery and crispy biscuits." },
  { id: 3, name: "Rolls", price: 500, inStock: false, left: 0, description: "Freshly baked rolls." },
  { id: 4, name: "Cupcakes", price: 400, inStock: true, left: 2, description: "Soft cupcakes with creamy frosting." },
  { id: 5, name: "Cookies", price: 300, inStock: true, left: 20, description: "Crunchy chocolate chip cookies." }
];

const courses = [
  { id: 1, title: "HTML & CSS Basics", category: "Web", hours: 10, price: 0 },
  { id: 2, title: "React Fundamentals", category: "Web", hours: 15, price: 1500 },
  { id: 3, title: "JavaScript Programming", category: "Programming", hours: 12, price: 1000 },
  { id: 4, title: "Python Programming", category: "Programming", hours: 20, price: 2000 },
  { id: 5, title: "Data Analysis", category: "Data", hours: 18, price: 1800 },
  { id: 6, title: "Introduction to AI", category: "Data", hours: 14, price: 0 },
  { id: 7, title: "Graphic Design Basics", category: "Design", hours: 10, price: 1200 },
  { id: 8, title: "UI/UX Design", category: "Design", hours: 16, price: 1500 }
];

const originalFetch = window.fetch.bind(window);

window.fetch = async function (url, options) {
  const parsed = new URL(url, window.location.origin);
  const path = parsed.pathname;

  if (
    !path.endsWith("/products") &&
    !path.endsWith("/broken") &&
    !path.endsWith("/courses")
  ) {
    return originalFetch(url, options);
  }

  await new Promise(resolve => setTimeout(resolve, 1000));

  if (parsed.hostname === "offline.gutech.example") {
    throw new Error("Unable to connect. Please check your connection.");
  }

  if (path.endsWith("/broken")) {
    return new Response("Server error", { status: 500 });
  }

  if (path.endsWith("/courses")) {
    const category = parsed.searchParams.get("category");

    const filteredCourses = category
      ? courses.filter(course => course.category === category)
      : courses;

    return new Response(JSON.stringify(filteredCourses), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  const search = parsed.searchParams.get("search") || "";

  const filteredProducts = bakeryProducts.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return new Response(JSON.stringify(filteredProducts), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};