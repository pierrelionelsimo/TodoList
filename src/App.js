import { Header } from './components/header/Header';
import { Input } from './components/input/Input';
import { ListContent } from './components/listContent/ListContent';
import { useState, useEffect } from 'react';
import './App.css';

function App() {


//state de la liste des taches
 const [taskList, setTaskList]= useState([])


   //creation du local storage
  useEffect(()=>{
   

    const storage= localStorage.getItem('taskList');

     if(storage){
    setTaskList(JSON.parse(storage));
    
    }

  }, []);



  const savelocal= (tasks)=>{
    localStorage.setItem('taskList', JSON.stringify(tasks));

  };

 const addTask=(title)=>{
    const newTask= {
        id:taskList.length +1,
        title:title,
        completed:false

    };

    setTaskList([...taskList, newTask]);

    const update=[...taskList,newTask] ;
    setTaskList(update);

    savelocal(update);
 };

 const editTask=(id, completedValue)=>{

  const update = taskList.map((task)=> task.id === id? {...task, completed :completedValue }: task)

setTaskList(update);
savelocal(update);
 

 }

 const deleteTask=(id) =>{
  const update= taskList.filter((task) => task.id !== id)
  setTaskList(update);
  savelocal(update);

 };

 const getTaskCount =()=>{
  const completedTask= taskList.filter((task)=> task.completed ===true);
  const incompletedTask= taskList.length - completedTask

  return(
    completedTask,
    incompletedTask
  )
}
const{ completedTask, incompletedTask } = getTaskCount();

  return (
    <>
      <div className="App">
        <header className="App-header">
          <Header/>
        </header>
      </div>

      <Input addTask={addTask} />

      <ListContent 
       taskList={taskList} 
       editTask={ editTask } deleteTask={ deleteTask } incompletedTask={incompletedTask} completedTask={completedTask} />

    </>
    
  );
}

export default App;
