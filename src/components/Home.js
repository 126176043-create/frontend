import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    axios.get("https://backend-uk77.onrender.com/foods")
      .then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🍔 Food Menu</h1>
      {foods.map(f => (
        <div key={f.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px", borderRadius: "10px" }}>
          <h3>{f.name}</h3>
          <p><b>Price:</b> ₹{f.price}</p>
          <p><b>Category:</b> {f.category}</p>
          <p><b>Description:</b> {f.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
