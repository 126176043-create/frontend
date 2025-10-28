import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [msg, setMsg] = useState("");
  const [food, setFood] = useState({
    id: "",
    name: "",
    price: "",
    category: "",
    description: ""
  });

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`https://backend-uk77.onrender.com/foods/${food.id}`, food);
      setMsg(res.data.msg);
    } catch {
      setMsg("Error updating food");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Update Food Item</h1>
      <input
        placeholder="Food ID"
        value={food.id}
        onChange={(e) => setFood({ ...food, id: e.target.value })}
      /><br />
      <input
        placeholder="Food Name"
        value={food.name}
        onChange={(e) => setFood({ ...food, name: e.target.value })}
      /><br />
      <input
        type="number"
        placeholder="Price"
        value={food.price}
        onChange={(e) => setFood({ ...food, price: e.target.value })}
      /><br />
      <input
        placeholder="Category"
        value={food.category}
        onChange={(e) => setFood({ ...food, category: e.target.value })}
      /><br />
      <textarea
        placeholder="Description"
        value={food.description}
        onChange={(e) => setFood({ ...food, description: e.target.value })}
      /><br />
      <button onClick={handleUpdate}>Update</button>
      <p>{msg}</p>
    </div>
  );
}

export default Update;
