import React, { useState } from "react";
import { mockTasks } from "../mockData";
import TaskItem from "../components/TaskItem";
import Input from "../components/Input";
import Button from "../components/Button";
import "./TaskPageStyle.css";

export default function TaskPage() {
  const [tasks, setTasks] = useState(mockTasks);
  const [newTask, setNewTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask();
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      {
        id: `${Date.now()}-${Math.random()}`,
        title: newTask.trim(),
        completed: false,
      },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  return (
    <div className="tasks">
      <h1 className="task-title">Task List</h1>

      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add one below!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              editTask={editTask}
            />
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="task-form">
        <Input
          id="new-task-input"
          placeholder="Add New Task"
          value={newTask}
          onChange={setNewTask}
        />
        <Button type="submit">Add</Button>
      </form>
    </div>
  );
}
