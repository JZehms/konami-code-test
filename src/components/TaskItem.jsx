import React, { useId, useState } from "react";
import PropTypes from "prop-types";

export default function TaskItem({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.title);
  const checkboxId = useId();

  const handleEdit = () => {
    if (isEditing) {
      if (editText.trim()) {
        editTask(task.id, editText.trim());
      } else {
        setEditText(task.title);
      }
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditText(task.title);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  return (
    <li className="task-item">
      <input
        id={`checkbox-${task.id}`}
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyPress}
          autoFocus
          className="edit-input"
        />
      ) : (
        <span className={task.completed ? "completed" : ""}>{task.title}</span>
      )}

      <div className="task-buttons">
        {isEditing ? (
          <>
            <button onClick={handleEdit} className="save-btn">
              Save
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              Edit
            </button>
            <button onClick={() => deleteTask(task.id)} className="delete-btn">
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  toggleTask: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
  editTask: PropTypes.func.isRequired,
};
