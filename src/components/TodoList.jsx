import TodoItem from "./TodoItem";

export default function TodoList({ todos, dispatch }) {
  return (
    <div>
      {todos.length > 0 ? (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))
      ) : (
        <p className="text-center text-gray-400 py-6">No todos yet!</p>
      )}
    </div>
  );
}
