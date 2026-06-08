import { useState } from "react";
import "./input.css";
export default function Input({ onSubmit }) {
  const [task, setTask] = useState("");
  const handleChange = (e) => {
    setTask(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(task);
    setTask("");
  };
  return (
    <div className="input">
      <input
        className="input-field"
        type="text"
        placeholder="Add a task"
        value={task}
        onChange={handleChange}
      />
      <button className="input-button" onClick={handleSubmit}>
        Add
      </button>
    </div>
  );
}
