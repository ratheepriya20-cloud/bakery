import "./PopularItems.css";

const popularData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500",
    name: "Chocolate Cake",
    price: "$25",
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=500",
    name: "Strawberry Pastry",
    price: "$12",
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=500",
    name: "Vanilla Cupcake",
    price: "$10",
  },

  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500",
    name: "Donuts Box",
    price: "$15",
  },

  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=500",
    name: "Fresh Cookies",
    price: "$8",
  },

  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?q=80&w=500",
    name: "Blueberry Cake",
    price: "$30",
  },
];

function PopularItems() {
  return (
    <section className="popular">

      <h1>Popular Bakery Items</h1>

      <p className="popular-text">
        Freshly baked cakes, pastries, cupcakes and cookies
        loved by our customers everyday.
      </p>

      <div className="popular-container">

        {popularData.map((item) => (
          <div className="popular-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="popular-content">

              <h2>{item.name}</h2>

              <p>{item.price}</p>

              <button>Order Now</button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default PopularItems;