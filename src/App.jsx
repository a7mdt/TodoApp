import { useReducer, useEffect } from "react";
import { todoReducer, initialState } from "./todoReducer";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";

export default function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === "active") return !todo.completed;
    if (state.filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen font-josefin bg-[hsl(0,0%,98%)]">
      <div
        className="h-52 bg-cover bg-no-repeat flex justify-center"
        style={{
          backgroundImage: "url('/assets/bg-desktop-light.jpg')",
        }}
      >
        <h1 className="text-4xl font-bold text-white tracking-[0.5em] mt-12">
          TODO
        </h1>
      </div>

      <div className="flex justify-center -mt-20">
        <div className="w-full max-w-lg">
          <TodoInput dispatch={dispatch} />

          <div className="bg-white shadow-lg rounded-md overflow-hidden">
            <TodoList todos={filteredTodos} dispatch={dispatch} />
            <TodoFilters
              todosLeft={state.todos.filter((t) => !t.completed).length}
              dispatch={dispatch}
              currentFilter={state.filter}
              todos={state.todos}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
