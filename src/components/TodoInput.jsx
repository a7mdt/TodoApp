import { useState } from "react";
import { FaPlus } from "react-icons/fa"; 

export default function TodoInput({ dispatch }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: "ADD_TODO", payload: text });
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-white rounded-md shadow-md px-4 py-2 mb-6 font-[poppins]"
    >
      <FaPlus className="text-gray-400 mr-3" size={17}/>

      <input
        type="text"
        placeholder="Create a new todo..."
        className="flex-1 py-1 outline-none bg-transparent text-gray-700 placeholder-gray-400"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </form>
  );
}
