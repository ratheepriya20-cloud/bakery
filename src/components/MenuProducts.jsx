import "./MenuProducts.css";

function MenuProducts() {

  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200",
      name: "Chocolate Cake",
      price: "$25",
      category: "Cake",
    },

    {
      id: 2,
      image: "https://images.unsplash.com/photo-1464306076886-da185f6a9d05?q=80&w=1200",
      name: "Strawberry Donut",
      price: "$12",
      category: "Donut",
    },

    {
      id: 3,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200",
      name: "Fresh Bread",
      price: "$10",
      category: "Bread",
    },

    {
      id: 4,
      image: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?q=80&w=1200",
      name: "Vanilla Cupcake",
      price: "$8",
      category: "Cupcake",
    },

    {
      id: 5,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1200",
      name: "Cookies Box",
      price: "$15",
      category: "Cookies",
    },

    {
      id: 6,
      image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=1200",
      name: "Chocolate Brownie",
      price: "$9",
      category: "Brownie",
    },

    {
      id: 7,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200",
      name: "Mini Donuts",
      price: "$14",
      category: "Donut",
    },

    {
      id: 8,
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1200",
      name: "Fruit Pastry",
      price: "$13",
      category: "Pastry",
    },

    {
      id: 9,
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1200",
      name: "Strawberry Pastry",
      price: "$11",
      category: "Pastry",
    },

    {
      id: 10,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=1200",
      name: "Cupcake Combo",
      price: "$18",
      category: "Cupcake",
    },

    {
      id: 11,
      image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200",
      name: "Butter Croissant",
      price: "$7",
      category: "Bakery",
    },

    {
      id: 12,
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200",
      name: "Red Velvet Cake",
      price: "$30",
      category: "Cake",
    },
  ];

  return (
    <section className="menu-products">

      <h2>Our Bakery Menu</h2>

      <p className="menu-subtitle">
        Freshly baked cakes, pastries, donuts, cookies and breads.
      </p>

      <div className="products-container">

        {products.map((item) => (
          <div className="product-card" key={item.id}>

            <div className="product-image">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="product-info">

              <span className="category">
                {item.category}
              </span>

              <h3>{item.name}</h3>

              <p className="price">
                {item.price}
              </p>

              <button
                onClick={() =>
                  alert(`${item.name} Added To Cart Successfully 🛒`)
                }
              >
                Add To Cart
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default MenuProducts;