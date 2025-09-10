import { AiOutlineClose } from "react-icons/ai";
import { FiCheck } from "react-icons/fi";
import Swal from "sweetalert2";

export default function TodoItem({ todo, dispatch }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 group font-[poppins]">
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            if (!todo.completed) {
              dispatch({ type: "TOGGLE_TODO", payload: todo.id });
              Swal.fire({
                title: "Completed!",
                text: "You completed this todo.",
                icon: "success",
                showConfirmButton: false,
                timer: 1500,
              });
            } else {
              dispatch({ type: "TOGGLE_TODO", payload: todo.id });
              Swal.fire({
                title: "Not Completed!",
                text: "It seems you changed your mind.",
                icon: "info",
                showConfirmButton: false,
                timer: 1500,
              });
            }
          }}
          className={`w-5 h-5 rounded-full flex items-center justify-center cursor-pointer 
    ${
      todo.completed ? "bg-gray-300 border-gray-300" : "border border-gray-400"
    }`}
        >
          {todo.completed && <FiCheck className="text-white text-xs" />}
        </button>

        <span
          className={`${
            todo.completed ? "line-through text-gray-400" : "text-gray-700"
          }`}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => {
          Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm",
          }).then((result) => {
            if (result.isConfirmed) {
              dispatch({ type: "DELETE_TODO", payload: todo.id });
              Swal.fire({
                title: "Deleted!",
                text: "Todo has been deleted.",
                icon: "success",
                showConfirmButton: false,
                timer: 1500,
              });
            }
          });
        }}
        className="text-gray-400 hover:text-red-500 duration-300 cursor-pointer"
      >
        <AiOutlineClose />
      </button>
    </div>
  );
}
