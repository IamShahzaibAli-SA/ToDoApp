import { useState } from "react";

function App() {
  const [xyzText, setxyzText] = useState("");
  const [items, setItems] = useState([]);
  
  const addItem = () => {
    setItems([...items, xyzText]);
  };

  const deleteItem = () => {

  }

  return (
    <div className="flex justify-center">
      <div>
        <input 
        type="text"
        onChange={(e) => setxyzText(e.target.value)}
        />
        <button onClick={addItem}>Add Item</button>
      </div>

      {items.map((item, index) => (
        <div>
          {index + 1} {item}
        </div>
      ))}
    </div>
  );
}

export default App;