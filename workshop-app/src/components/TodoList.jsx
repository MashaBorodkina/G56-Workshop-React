import "./Custom.css";
import { useState } from "react";

export default function TodoList({ tasks, onDeleteTask, onToggleCompleted, onToggleEditing }) {
    return (
    <form className="ms-md-5 me-5 mb-4 mt-3 mx-md-auto container-md todo-filter-width p-2">

        {tasks.map((task, index) => (
      <div key={index} id="list-element" className={`border border-1 rounded-1 p-2 ${task.completed ? "bg-primary bg-opacity-10":""}`}>
        <div className="d-flex pe-0 align-items-center">
          <h6 className="title-list-element fw-semibold mb-1 fs-6 py-1">
              {task.title}
          </h6>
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
                onClick={() => onToggleEditing(index)}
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
            </div>
          </div>
        </div>

        <div className="description-list-element">
          <p className="mb-2 font-size-ExToDo">{task.description}</p>

          <div className="d-flex align-items-center font-size-ExToDo pb-2">
            <div className="d-flex align-items-center flex-wrap gap-2 pt-2">
              <span className="d-inline-flex align-items-center gap-2 small text-muted">
                <i className="bi bi-calendar3"></i>
                <span className="due-list-element">Due: {task.dueDate} </span>
              </span>
              <span className="assign-list-element badge text-bg-info">
                {task.assign}
              </span>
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
