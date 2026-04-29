import { useParams, Link } from "react-router-dom";
import data from "../data/catalog.json";

function Detail() {
  const { name } = useParams();

  const item = data.find((p) => p.itemname === name);

  if (!item) return <h1>Item Not Found</h1>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">⬅ Back</Link>

      <h1>{item.itemname}</h1>
      <h3>{item.category}</h3>

      <img
        src={item.image}
        alt={item.itemname}
        style={{ width: "400px", marginTop: "20px" }}
      />

      <div style={{ marginTop: "20px" }}>
        {item.itemprops.map((prop, index) => (
          <p key={index}>
            <strong>{prop.label}</strong>: {prop.value}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Detail;