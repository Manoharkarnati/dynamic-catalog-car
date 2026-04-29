import data from "../data/catalog.json";
import { Link } from "react-router-dom";

function Home() {
  const categories = {};

  data.forEach((item) => {
    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push(item);
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dynamic Catalog</h1>

      {Object.keys(categories).map((cat) => (
        <div key={cat} style={{ marginBottom: "30px" }}>
          <h2>{cat}</h2>

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {categories[cat].map((item) => (
              <Link
                key={item.itemname}
                to={`/item/${item.itemname}`}
                style={{ textDecoration: "none", color: "black" }}
              >
                <div
                  style={{
                    width: "220px",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "10px"
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.itemname}
                    style={{
                      width: "100%",
                      height: "140px",
                      objectFit: "cover"
                    }}
                  />

                  <h3>{item.itemname}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;