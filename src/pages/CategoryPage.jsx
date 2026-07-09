import "./CategoryPage.css";
import { useParams, useNavigate } from "react-router-dom";

const allProducts = {
  cakes: [
    {
      id: 1,
      name: "Chocolate Cake",
      price: "$25",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500",
    },
    {
      id: 2,
      name: "Strawberry Cake",
      price: "$28",
      image:
        "https://images.unsplash.com/photo-1542826438-bd32f43d626f?q=80&w=500",
    },
  ],

  cupcakes: [
    {
      id: 1,
      name: "Vanilla Cupcake",
      price: "$12",
      image:
        "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=500",
    },
  ],

  cookies: [
    {
      id: 1,
      name: "Chocolate Cookies",
      price: "$10",
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=500",
    },
  ],

  donuts: [
    {
      id: 1,
      name: "Glazed Donuts",
      price: "$15",
      image:
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500",
    },
  ],

  pastries: [
    {
      id: 1,
      name: "Cream Pastry",
      price: "$18",
      image:
        "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?q=80&w=500",
    },
  ],

  brownies: [
    {
      id: 1,
      name: "Fudgy Brownies",
      price: "$14",
      image:
        "https://images.unsplash.com/photo-1603532648955-039310d9ed75?q=80&w=500",
    },
  ],
};

function CategoryPage() {
  const { name } = useParams();
  const navigate = useNavigate();

  // ⭐ SAFE LOWERCASE (important fix)
  const key = name ? name.toLowerCase() : "";

  const products = allProducts[key] || [];

  return (
    <div className="category-page">

      <h1 className="title">
        {key ? key.toUpperCase() : "CATEGORY"}
      </h1>

      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <div className="product-grid">

        {products.length > 0 ? (
          products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h2>{item.name}</h2>
              <p>{item.price}</p>
              <button>Buy Now</button>
            </div>
          ))
        ) : (
          <h2>No Products Found</h2>
        )}

      </div>
    </div>
  );
}

export default CategoryPage;