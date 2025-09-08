import React, { useState } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState(["Eat", "Sleep", "Code"]);
  const [newTask, setNewTask] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  function handleInputChange(e) {
    setNewTask(e.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((tasks) => [...tasks, newTask]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    setTasks((tasks) => tasks.filter((_, i) => i !== index));
  }

  function startEdit(index) {
    setEditingIndex(index);
    setEditingValue(tasks[index]);
  }

  function saveEdit(index) {
    if (editingValue.trim() === "") return;
    setTasks((tasks) =>
      tasks.map((task, i) => (i === index ? editingValue : task))
    );
    setEditingIndex(null);
    setEditingValue("");
  }

  return (
    <div className="max-w-2xl mx-auto mt-12">
      {/* Title */}
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-8 border-b pb-2">
        To-Do List
      </h1>

      {/* Input + Add */}
      <div className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="What do you need to do?"
          value={newTask}
          onChange={handleInputChange}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black"
        />
        <button
          onClick={addTask}
          className="px-5 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition"
        >
          Add
        </button>
      </div>

      {/* Tasks */}
      <ol className="space-y-3">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex items-center justify-between border-b border-gray-200 pb-2"
          >
            {editingIndex === index ? (
              <div className="flex flex-1 gap-2">
                <input
                  type="text"
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                  className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black"
                />
                <button
                  onClick={() => saveEdit(index)}
                  className="px-3 py-1 bg-black text-white rounded-md hover:bg-gray-800"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingIndex(null)}
                  className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span className="flex-1 text-gray-800">{task}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(index)}
                    className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(index)}
                    className="px-3 py-1 border border-red-400 text-red-600 rounded-md hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
