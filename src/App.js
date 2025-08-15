import React, { useState } from "react";

function App() {
  const [names, setNames] = useState([]);
  const [inputValue, setInputValue] = useState("");

 
  const handleAddName = () => {
    if (inputValue.trim() === "") return;
    setNames([...names, inputValue]);
    setInputValue("");
  };


  const handleDeleteName = (index) => {
    const newList = names.filter((_, i) => i !== index);
    setNames(newList);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Quản lý danh sách tên</h1>

      <input
        type="text"
        placeholder="Nhập tên..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={handleAddName}>Thêm</button>

      <ul style={{ marginTop: "20px" }}>
        {names.map((name, index) => (
          <li key={index} style={{ marginBottom: "5px" }}>
            {name}
            <button
              onClick={() => handleDeleteName(index)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
