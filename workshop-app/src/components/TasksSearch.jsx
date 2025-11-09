import "./TaskSearch.css";

export default function TasksSearch() {
  return (
    <>
      <div className="d-flex align-items-center mt-1 ms-sm-1">
        <h3 className="">Tasks</h3>
        <div className="input-group align-items-cente ms-3 ms-md-auto task-search-width">
          <label htmlFor="task-search" className="visually-hidden">
            Search Tasks
          </label>
          <input
            id="task-search"
            type="text"
            className="form-control"
            placeholder="Search tasks..."
          />
          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>
        </div>
      </div>
      <hr className="mt-2" />
    </>
  );
}
