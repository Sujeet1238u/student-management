import TaskItem from './Taskitems'

export default function TaskList({ tasks, deleteTask, editTask }) {
  if (tasks.length === 0) {
    return null
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
    </ul>
  )
}
