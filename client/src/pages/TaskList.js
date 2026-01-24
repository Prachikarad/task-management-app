import { useState } from "react";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  // Delete task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Mark task as completed
  const markCompleted = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].status = "Completed";
    setTasks(updatedTasks);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      {/* Task Form */}
      <TaskForm onSave={addTask} onCancel={() => {}} />

      {/* Task List */}
      {tasks.length === 0 ? (
        <p className="text-gray-500 mt-6">No tasks added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {tasks.map((task, index) => (
            <TaskItem
              key={index}
              task={task}
              onDelete={() => deleteTask(index)}
              onToggle={() => markCompleted(index)}
              onEdit={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
