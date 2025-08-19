function ToDo() {
    function callFun() {
        alert("Button clicked!");
    }
  return (
    <div>
      <h1>To-Do List</h1>
      <ul>
        <li>Learn React</li>
        <li>Build a To-Do App</li>
        <li>Deploy to Netlify</li>
      </ul>
      <button onClick={callFun}></button>
    </div>
  );
}
export default ToDo;
