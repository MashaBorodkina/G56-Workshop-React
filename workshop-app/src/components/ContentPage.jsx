import TasksSearch from "./TasksSearch";
import TodoForm from "./TodoForm";
import TodoFilter from "./TodoFilter";
import TodoList from "./TodoList";
import { useState } from "react";


export default function ContentPage() {
    const [tasks, setTasks] = useState([]);

   function addTask(newTask) {
        setTasks((prevTasks) => [...prevTasks, newTask]);
   }
   function deleteTask(index) {
       setTasks((prevTasks) => prevTasks.filter((_, i) => i !==index));
   }

  return (
    <>
      <TasksSearch />
      <TodoForm onAddTask={addTask}/>
      <TodoFilter />
      <TodoList tasks={tasks} onDeleteTask={deleteTask}/>
    </>
  );
}
