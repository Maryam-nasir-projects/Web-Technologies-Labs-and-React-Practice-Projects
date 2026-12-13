
const bakeryProducts = [
  {
    id: 1,
    name: "Brownies",
    price: 450,
    inStock: true,
    left: 12,
    description: "Fudgy, with cocoa and walnuts."
  },
  {
    id: 2,
    name: "Nankhatai",
    price: 350,
    inStock: true,
    left: 8,
    description: "Traditional, buttery and crispy biscuits."
  },
  {
    id: 3,
    name: "Rolls",
    price: 500,
    inStock: false,
    left: 0,
    description: "Freshly baked rolls."
  },
  {
    id: 4,
    name: "Cupcakes",
    price: 400,
    inStock: true,
    left: 2,
    description: "Soft cupcakes with creamy frosting."
  },
  {
    id: 5,
    name: "Cookies",
    price: 300,
    inStock: true,
    left: 20,
    description: "Crunchy chocolate chip cookies."
  }
];

const originalFetch = window.fetch.bind(window);

window.fetch = async function (url, options) {
  const parsed = new URL(url, window.location.origin);

 if (
  !parsed.pathname.endsWith("/products") &&
  !parsed.pathname.endsWith("/broken")
) {
  return originalFetch(url, options);
}

  await new Promise(resolve => setTimeout(resolve, 1000));

  if (parsed.hostname === "offline.gutech.example") {
    throw new Error("Unable to connect. Please check your connection.");
  }

  if (parsed.pathname.endsWith("/broken")) {
    return new Response("Server error", { status: 500 });
  }

  const search = parsed.searchParams.get("search") || "";

  const filtered = bakeryProducts.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return new Response(JSON.stringify(filtered), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};
