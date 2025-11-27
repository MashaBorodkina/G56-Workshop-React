import "./Custom.css";

export default function TasksSearch({theme, onToggleTheme}) {
  return (
    <>
      <div className="d-flex align-items-center mt-1 ms-md-5 ms-sm-1 me-0">
        <h3 className="">Tasks</h3>
        <div className="input-group ms-md-5 task-search-width">
          <label htmlFor="task-search" className="visually-hidden">
            Search Tasks
          </label>
          <input
            id="task-search"
            type="text"
            className="form-control"
            placeholder="Search tasks..."
          />
          <span className="input-group-text me-1">
            <i className="bi bi-search"></i>
          </span>
            <button
            type="button"
            className={`btn btn-sm btn-outline-${theme === "light" ? "dark" : "light"}`}
            onClick={onToggleTheme}>
                {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
        </div>
      </div>
      <hr className="mt-2" />
    </>
  );
}
