import React, { useState} from 'react'
import './App.css'
const Todo = () => {
    const [tasks,setTasks] = useState([]);
    const [newtask,setNewTask] = useState("");
 function handleInputChange(event){
    setNewTask(event.target.value);
 } 
 function addTask(){
   if(newtask.trim() !== ""){
    setTasks([...tasks,newtask]);
    setNewTask("");
 }}
 function deleteTask(index){
    const updatedTasks = tasks.filter((element,i) => i !== index);
    setTasks(updatedTasks);
 }
  
  return (
    <div className='todo'>
        <h1>TO DO LIST</h1>
      <div>
        <input type='text' placeholder='Enter your task' 
        value={newtask} onChange={handleInputChange}  className='ipt'/>
      <button className='addbtn' onClick={addTask}>ADD</button>
      </div>
      <ul>
        {tasks.map((task,index) =>
        <li key={index}>
            <span className='text'>{task}</span>
            <button className='delbtn' onClick={() => deleteTask(index)}>DELETE</button>
        </li>)}
      </ul>
    </div>
    
  )
}

export default Todo
