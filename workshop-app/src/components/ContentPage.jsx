import TasksSearch from "./TasksSearch";
import TodoForm from "./TodoForm";
import TodoFilter from "./TodoFilter";
import TodoList from "./TodoList";
import { useState } from "react";


export default function ContentPage() {
    const [tasks, setTasks] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');//all /active /done
    const [sortOrder, setSortOrder] = useState('none');//none /asc /desc

   function addTask(newTask) {
       const taskWithCompleted = {
           ...newTask,
           completed: false,
           createdAt: new Date().toISOString(),
           isEditing: false,
        };
    setTasks((prevTasks) => [...prevTasks, taskWithCompleted]);
   }

   function toggleTaskCompleted(index){
       setTasks((prevTasks) =>
       prevTasks.map((task, i) =>
       i===index ? {...task, completed: !task.completed} : task)
       );
   }

   function deleteTask(index) {
       setTasks((prevTasks) => prevTasks.filter((_, i) => i !==index));
   }

   function toggleEditing(index) {
       setTasks((prevTasks) =>
       prevTasks.map((task, i) =>
       i===index ? {...task, isEditing: !task.isEditing} : task)
       );
   }

   function updateTask(index, updatedFields) {
       setTasks((prevTasks) =>
       prevTasks.map((task, i) =>
       i===index ? {...task, ...updatedFields}: task)
       );
   }

   const filteredTasks = tasks.filter(task => {
       if(filterStatus === 'active') return !task.completed;
       if(filterStatus === 'done') return task.completed;
       return true;
   })

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        if(sortOrder === 'asc') return a.dueDate.localeCompare(b.dueDate);
        if(sortOrder === 'desc') return b.dueDate.localeCompare(a.dueDate);
        return 0;
    })

  return (
    <>
      <TasksSearch />
      <TodoForm onAddTask={addTask}/>
      <TodoFilter
          filterStatus={filterStatus}
          sortOrder={sortOrder}
          onChangeFilter={() => {
          setFilterStatus(prev => prev === 'all' ? 'active' :
              prev === 'active' ? 'done' : 'all');}}
                  onChangeSort={() => {
                      setSortOrder(prev => prev === 'none' ? 'asc' :
                      prev === 'asc' ? 'desc' : 'none')}} />
      <TodoList
       tasks={sortedTasks}
       onDeleteTask={deleteTask}
       onToggleCompleted={toggleTaskCompleted}
       onToggleEditing={toggleEditing}
       onUpdateTask={updateTask}/>
    </>
  );
}
