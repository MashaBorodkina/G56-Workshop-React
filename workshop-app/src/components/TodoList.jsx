import "./Custom.css";
import { useState } from "react";
import { People } from "../data/peopleData.js"

export default function TodoList({ tasks, onDeleteTask, onToggleCompleted, onToggleEditing, onUpdateTask }) {
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editDueDate, setEditDueDate] = useState("");
    const [editAssign, setEditAssign] = useState("");


    return (
    <form className="ms-md-5 me-5 mb-4 mt-3 mx-md-auto container-md todo-filter-width p-2">

        {tasks.map((task, index) =>
            (
      <div key={index} id="list-element" className={`border border-1 rounded-1 p-2 ${task.completed ? "bg-primary bg-opacity-10":""}`}>
        <div className="d-flex pe-0 align-items-center">
            {task.isEditing ? (
                <input
                className="form-control form-control-sm"
                value={editTitle || task.title}
                onChange={e => setEditTitle(e.target.value)}/>
                ) : (
          <h6 className="title-list-element fw-semibold mb-1 fs-6 py-1">
              {task.title}
          </h6>
                )}
          <div className="ms-auto d-flex flex-column flex-sm-row align-items-end align-items-sm-center">
            <span
              id="created-data"
              className="created-list-element ms-auto text-muted font-size-ExToDo"
            >
              Created: {new Date(task.createdAt).toLocaleString()}
            </span>
            <div

              className="btn-group mt-0 mt-sm-0"
              role="group"
              aria-label="Actions"
            >
              {/*Done*/}
              <button
                className="btn btn-outline-success btn-sm d-inline-flex align-items-center justify-content-center p-1 ms-1"
                style={{ width: "1.55rem", height: "1.55rem" }}
                aria-label="Mark done"
                type="button"
                onClick={() => onToggleCompleted(index)}
              >
                <i className="bi bi-check2"></i>
              </button>
              {/* Edit */}
              <button
                className="btn btn-outline-primary btn-sm d-inline-flex align-items-center justify-content-center p-1"
                style={{ width: "1.55rem", height: "1.55rem" }}
                aria-label="Edit"
                type="button"
                onClick={() => {
                    setEditTitle(task.title);
                    setEditDescription(task.description);
                    setEditDueDate(task.dueDate);
                    setEditAssign(task.assign);
                    onToggleEditing(index)}}
              >
                <i className="bi bi-pencil"></i>
              </button>
              {/*Delete*/}
              <button
                className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center p-1"
                style={{ width: "1.55rem", height: "1.55rem" }}
                aria-label="Delete"
                type="button"
                onClick={() => onDeleteTask(index)}
              >
                <i className="bi bi-trash"></i>
              </button>
                {task.isEditing && (
                    <>
                        <button
                        type="button"
                        className="btn btn-success btn-sm p-1 ms-1"
                        onClick={() => {
                        onUpdateTask(index, { title:editTitle, description:editDescription, dueDate:editDueDate, assign:editAssign });
                        onToggleEditing(index);
                        }}
                        >
                            Save
                </button>
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm p-1 ms-1"
                            onClick={() => onToggleEditing(index)}
                        >
                            Cancel
                        </button>
                    </>
                )}
            </div>
          </div>
        </div>

        <div className="description-list-element">
            {task.isEditing ? (<input
                    className="form-control form-control-sm"
                    value={editDescription || task.description}
                    onChange={e => setEditDescription(e.target.value)}/>
            ) : (<p className="mb-2 font-size-ExToDo">{task.description}</p>)}
          <div className="d-flex align-items-center font-size-ExToDo pb-2">
            <div className="d-flex align-items-center flex-wrap gap-2 pt-2">
                {task.isEditing ? (<input
                        type="datetime-local"
                className="form-control form-control-sm"
                value={editDueDate|| task.dueDate}
                onChange={e => setEditDueDate(e.target.value)}/>
                    ) : (<span className="d-inline-flex align-items-center gap-2 small text-muted">
                <i className="bi bi-calendar3"></i>
                <span className="due-list-element">Due: {task.dueDate.split("T")[0]} </span>
                    <span className="due-list-element">{task.dueDate.split("T")[1]} </span>

                    </span>)}

                {task.isEditing ? (<select
                className="form-control form-control-sm"
                value={editAssign || task.assign}
                onChange={e => setEditAssign(e.target.value)}>
                        {People.map((person) => (
                        <option key={person.id} value={person.name}>
                            {person.name}
                        </option>
                        ))}
                        </select>
                ) : (<span className="assign-list-element badge text-bg-info">
                {task.assign}
              </span>)}
              <span
                id="attach-list-element"
                className="badge text-bg-secondary"
              >
                {task.attachmentsCount > 0 ? `${task.attachmentsCount} attachments`:"No Attachments"}
              </span>
              {task.completed && (
              <span className="done-list-element badge text-bg-info disabled">
                  Done
                  </span>
                  )
                  }
            </div>
          </div>
        </div>
      </div>
        ))}
    </form>
  );

}
