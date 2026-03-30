function Taskinput({ inputText, setInputText, addTask }) {
  return (
    <div>
      <input 
        type="text" 
        value={inputText} 
        onChange={(e) => setInputText(e.target.value)} 
        placeholder="Enter a task..."
      />
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}
export default Taskinput;