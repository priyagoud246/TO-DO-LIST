import React from 'react'
import { useState } from 'react'
import './List.css'

const List = () => {
  const [tasks, setTasks] = useState([
    {id:1,text:'Go to Gym',completed: false}, {id:2,text:'Eat breakfast',completed: false},{id:3,text:'Go to shopping',completed: false}])
  const [newTask, setNewTask] = useState("")
  function handleChange(event) {
    setNewTask(event.target.value)
  } 
  //add new task
  function handleAdd(){
    if(newTask.trim() === "") return; //ignore empty input
    const newTaskObj = {id:Date.now(),text:newTask}
    setTasks([...tasks, newTaskObj]);  //add tasks
    setNewTask(""); //clear input
  } 
  //delete button
  function handleDelete(id){
      const updatedTasks = tasks.filter(task=> task.id !== id)
      setTasks(updatedTasks)
  }
  //add checkbox toggle
  function handleCheck(id){
    const updatedTask = tasks.map(task => task.id === id ? {...task,completed: !task.completed} : task);
    setTasks(updatedTask)
  }
  return (
    <div className='container'>
       <h1>To-Do List</h1>
      <input type="text" placeholder='Add new task…' onChange={handleChange} value={newTask}/>
      <button onClick={handleAdd}>Add</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input type = "checkbox" 
            checked = {task.completed}
            onChange={()=>handleCheck(task.id)} />
            <span className={task.completed ? "completed" : ""}>{task.text}</span>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
        </ul>
    </div>
  );
};

export default List