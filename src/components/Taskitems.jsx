
export default function Taskitem({ task, deleteTask, toggleComplete }) {
  return (
    <li style={{ textDecoration: task.completed ? 'line-through' : 'none', margin: '10px 0' }}>
      {task.text}
      <button onClick={() => toggleComplete(task.id)} style={{ marginLeft: '10px' }}>
        {task.completed ? 'Undo' : 'Complete'}
      </button>
      <button onClick={() => deleteTask(task.id)} style={{ marginLeft: '5px', color: 'red' }}>
        Delete
      </button>
    </li>
  );
}
