import React, { useState } from 'react';

export default function Todos() {
  const [todos, setTodos] = useState([
    { task: 'Sample task', srno: '1' }
  ]);

  const [item, setItem] = useState('');
  const [editTask, setEditTask] = useState('');
  const [editId, setEditId] = useState(null);

  const show = (event) => {
    setItem(event.target.value);
  };

  const added = () => {
    if (item.trim() === '') return;
    const newTodo = {
      task: item,
      srno: Date.now().toString(),
    };
    setTodos([...todos, newTodo]);
    setItem('');
  };

  const del = (id) => {
    const updatedTodos = todos.filter((todo) => todo.srno !== id);
    setTodos(updatedTodos);
  };

  const startEdit = (id) => {
    const taskToEdit = todos.find((todo) => todo.srno === id);
    if (taskToEdit) {
      setEditTask(taskToEdit.task);
      setEditId(id);
    }
  };

  const saveEdit = () => {
    if (editTask.trim() === '') return;
    const updatedTodos = todos.map((todo) =>
      todo.srno === editId ? { ...todo, task: editTask } : todo
    );
    setTodos(updatedTodos);
    setEditTask('');
    setEditId(null);
  };

  return (
    <div style={{
      padding: '20px',
      maxWidth: '600px',
      margin: 'auto',
      fontFamily: 'Arial',
      backgroundColor: '#f3f4f6',
      borderRadius: '10px'
    }}>
      <h2 style={{ color: '#1f2937' }}>🎯 Todo List</h2>

      {/* Add Task Section */}
      <div style={{
        backgroundColor: '#e0f7fa',
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <input
          type="text"
          placeholder="Enter task"
          value={item}
          onChange={show}
          style={{
            padding: '8px',
            width: '70%',
            borderRadius: '5px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={added}
          style={{
            marginLeft: '10px',
            padding: '8px 12px',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <ul style={{ listStyleType: 'none', paddingLeft: '0' }}>
        {todos.map((todo) => (
          <li
            key={todo.srno}
            style={{
               
              backgroundColor: '#fff',
              marginBottom: '10px',
              padding: '10px',
              borderRadius: '6px',
              boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)'
            }}
          >
            <strong style={{ color: '#6b7280' }}>
              {new Date(parseInt(todo.srno)).toLocaleString()}
            </strong>
            <div style={{ marginTop: '5px', color:'black',fontSize: '16px' }}>
              {todo.task}
            </div>
            <div style={{ marginTop: '10px' }}>
              <button
                onClick={() => del(todo.srno)}
                style={{
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  padding: '6px 10px',
                  marginRight: '10px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
              <button
                onClick={() => startEdit(todo.srno)}
                style={{
                  backgroundColor: '#2196f3',
                  color: 'white',
                  border: 'none',
                  padding: '6px 10px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Edit
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Edit Section */}
      {editId && (
        <div style={{
          backgroundColor: '#fff3cd',
          padding: '15px',
          borderRadius: '8px',
          marginTop: '20px',
          border: '1px solid #ffeeba'
        }}>
          <h4 style={{ marginBottom: '10px' }}>✏️ Edit Task</h4>
          <input
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            style={{
              padding: '8px',
              width: '70%',
              borderRadius: '5px',
              border: '1px solid #ccc'
            }}
          />
          <button
            onClick={saveEdit}
            style={{
              marginLeft: '10px',
              padding: '8px 12px',
              backgroundColor: '#ff9800',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
}
