import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState("");
  const [food, setFood] = useState({
    name: "",
    price: "",
    category: "",
    description: ""
  });

  const handleAdd = async () => {
    try {
      const res = await axios.post("https://backend-uk77.onrender.com/foods", food);
      setMsg(res.data.msg);
      setFood({ name: "", price: "", category: "", description: "" });
    } catch {
      setMsg("Error adding food");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Add Food Item</h1>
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
      <button onClick={handleAdd}>Add Food</button>
      <p>{msg}</p>
    </div>
  );
}

export default Add;
