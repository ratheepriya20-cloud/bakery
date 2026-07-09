import "./Categories.css";

const categoryData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500",
    title: "Cakes",
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=500",
    title: "Cup Cakes",
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=500",
    title: "Cookies",
  },

  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500",
    title: "Donuts",
  },

  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?q=80&w=500",
    title: "Pastries",
  },

  {
    id: 6,
    image:
      "https://images.openai.com/static-rsc-4/hnniFx1JacPNf-dpySXxvciULtJgdmTnvMJxvePJCR3SvvFYl2RcK8ZfGzFRCeG5pa3128Da4KHGL7tCKSghDePSb0IGGOao2PAQC1Wa9ItEs70-UXbOicfTob0mqFNaboA8eJeTVzBFLoWJ7Wv1QPhuE5-tcHRmt4KvxRsWBG3gpTaQb4EfKRDtB0Sw3OTw?purpose=fullsize",
    title: "Brownies",
  },
];

function Categories() {
  return (
    <section className="categories">

      <h1>Our Categories</h1>

      <div className="category-container">

        {categoryData.map((item) => (
          <div className="category-card" key={item.id}>

            <img src={item.image} alt={item.title} />

            <div className="category-content">
              <h2>{item.title}</h2>

              <button onClick={() => navigate(`/category/${item.title.toLowerCase().replace(" ", "")}`)}>
      View More
    </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;