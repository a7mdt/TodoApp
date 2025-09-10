import Swal from "sweetalert2";

export default function TodoFilters({
  todosLeft,
  dispatch,
  currentFilter,
  todos,
}) {
  return (
    <div className="flex justify-between items-center px-4 py-3 text-gray-500 text-sm font-[poppins]">
      <span>{todosLeft} items left</span>

      <div className="flex gap-3">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
            className={`capitalize hover:text-blue-500 duration-300 cursor-pointer ${
              currentFilter === f ? "text-blue-500 font-bold" : ""
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {todos.some((t) => t.completed) && (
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
                dispatch({ type: "CLEAR_COMPLETED" });
                Swal.fire({
                  title: "Deleted!",
                  text: "Completed todos have been deleted.",
                  icon: "success",
                  showConfirmButton: false,
                  timer: 1500,
                });
              }
            });
          }}
          className="hover:text-blue-500 duration-300 cursor-pointer"
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}
