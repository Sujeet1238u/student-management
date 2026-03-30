function TaskInput({ inputText, setInputText, addTask }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    addTask()
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-input">
        Add a new task
      </label>
      <input
        id="task-input"
        className="task-input"
        type="text"
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        placeholder="Enter a task"
      />
      <button className="primary-button" type="submit">
        Add task
      </button>
    </form>
  )
}

export default TaskInput
