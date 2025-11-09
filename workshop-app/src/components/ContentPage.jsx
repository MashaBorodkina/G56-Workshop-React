import TasksSearch from "./TasksSearch";
import TodoForm from "./TodoForm";
import TodoFilter from "./TodoFilter";
import TodoList from "./TodoList";

export default function ContentPage() {
  return (
    <>
      <TasksSearch />
      <TodoForm />
      <TodoFilter />
      <TodoList />
    </>
  );
}
