import "./Custom.css";

const People = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

export default function TodoForm() {
  return (
    <form
      id="form-container"
      className="ms-md-5 me-5 mb-4 mt-3 mx-md-auto container-md todo-form-width"
    >
      <div className="title-row my-1 mx-0">
        <label htmlFor="title" className="form-label">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          className="form-control rounded-1"
        />
      </div>

      <div className="description-row my-1 mx-0">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="form-control rounded-1"
          rows="3"
        ></textarea>
      </div>

      <div className="row">
        <div className="col-md-6">
          <label htmlFor="due-date" className="form-label">
            Due Date
          </label>
          <div className="input-group">
            <input
              type="datetime-local"
              id="due-date"
              name="dueDate"
              className="date-time-picker form-control rounded-1"
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <label htmlFor="assign" className="form-label">
            Assign To
          </label>
          <select
            id="assign"
            name="assign"
            className="form-select rounded-1"
            defaultValue=""
          >
            <option value="" disabled>
              --Select Person (Optional)--
            </option>
            {People.map((person) => (
              <option key={person.id} value={person.name}>
                {person.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="attachments-row my-1 mx-0">
        <label htmlFor="attachments" className="form-label">
          Attachments
        </label>

        <div className="input-group bg-light rounded-1">
          <label
            className="input-group-text font-size"
            role="button"
            htmlFor="attachments"
          >
            <i className="bi bi-paperclip me-2"></i>Choose Files
          </label>
          <input id="attachments" type="file" className="d-none" multiple />

          <div
            id="files-status"
            className="form-control d-flex align-items-center gap-2 p-0 rounded-1"
          >
            <span className="flex-grow-1 text-muted border-1 m-2 text-truncate font-size">
              No file chosen
            </span>
            <button
              type="button"
              id="files-clear"
              className="btn-close m-2"
              aria-label="Clear selected files"
            ></button>
          </div>
        </div>
      </div>
      <div className="row my-3 mx-0">
        <input type="text" className="form-control rounded-1" />
      </div>

      <div className="add-todo-btn-wrapper text-end">
        <button
          id="add-todo"
          type="button"
          className="btn btn-primary rounded-1 font-size"
        >
          + Add Todo
        </button>
      </div>
    </form>
  );
}
