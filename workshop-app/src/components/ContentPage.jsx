import TasksSearch from "./TasksSearch";
import TodoForm from "./TodoForm";
import TodoFilter from "./TodoFilter";
import TodoList from "./TodoList";
import { useState } from "react";


export default function ContentPage() {
    const [tasks, setTasks] = useState([]);

    function addTask(newTask) {
        const title = (newTask.title ?? "").trim().toLowerCase();
        const description = (newTask.description ?? "").trim().toLowerCase();
        const date = newTask.date.toISOString().split("T")[0];
        const assign = newTask.assign.trim().toLowerCase();
        const attachments = newTask.attachmentsCount;

    }

  return (
    <>
      <TasksSearch />
      <TodoForm />
      <TodoFilter />
      <TodoList />
    </>
  );
}
