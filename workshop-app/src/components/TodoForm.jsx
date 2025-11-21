import "./Custom.css";
import {useState, useRef} from "react";

const People = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

export default function TodoForm({onAddTask}) {
    const [attachmentsCount, setAttachmentCount] = useState(0);
    const [attachments, setAttachments] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [assign, setAssign] = useState("");
    const [errors, setErrors] = useState({});
    const [chosenFile, setChosenFile] = useState("No file chosen")

    const fileInputRef = useRef(null);

     function handleAddAttachment(e) {
        const files = e.target.files;
        const newFiles = files ? Array.from(files) : [];
        const count = newFiles ? newFiles.length : 0;

        (files.length > 0 ? setChosenFile(files[0].name):"No file chosen")
        setAttachments((prev) => [...prev, ...newFiles]);
        setAttachmentCount((prev) => prev + newFiles.length);

    }

    function handleClearAttachments(e) {
        setAttachments([]);
        setAttachmentCount(0);
        setChosenFile("No file chosen");

        if(fileInputRef.current){
            fileInputRef.current.value="";
            }
    }

    function handleSubmit(e) {
        const today = new Date().toISOString().split("T")[0];
        e.preventDefault();
        const newTask = {title, description, dueDate, assign, attachmentsCount};
        const validationErrors = {}
        if(title.trim() === ""){
            validationErrors.title = "Title is required"}
        if(description.trim() === "") {
            validationErrors.description = "Description is required"}
        if(assign.trim() === "") {
            validationErrors.assign = "Assign is required"}
        if(dueDate.trim() === "") {
            validationErrors.dueDate = "Due date is required"}
        if(dueDate !== "" && dueDate < today) {
            validationErrors.dueDate = "Future date required"}
        if(Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
            }else{
                setErrors({})
                onAddTask(newTask);
                setTitle("");
                setDescription("");
                setDueDate("");
                setAssign("");
                setAttachments([]);
                setAttachmentCount(0);
                setChosenFile("No file chosen")
                }

    }

  return (
    <form
      id="form-container"
      className="ms-md-5 me-5 mb-4 mt-3 mx-md-auto container-md todo-form-width"
    >
      <div className="title-row my-1 mx-0">
        <div className="d-flex justify-content-between align-items-center">
        <label htmlFor="title" className="form-label mb-0">
          Title
        </label>
        {errors.title && <div className="text-danger small">{errors.title}</div>}
        </div>
        <input
          id="title"
          name="title"
          type="text"
          className="form-control rounded-1"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}/>
      </div>

      <div className="description-row my-1 mx-0">
        <div className="d-flex justify-content-between align-items-center">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        {errors.description && <div className="text-danger small">{errors.description}</div>}
                </div>
        <textarea
          id="description"
          name="description"
          className="form-control rounded-1"
          rows="3"
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="d-flex justify-content-between align-items-center">
          <label htmlFor="due-date" className="form-label">
            Due Date
          </label>
          {errors.dueDate && <div className="text-danger small">{errors.dueDate}</div>}
                          </div>
          <div className="input-group">
            <input
              type="datetime-local"
              id="due-date"
              name="dueDate"
              className="date-time-picker form-control rounded-1"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        <div className="col-md-6">
            <div className="d-flex justify-content-between align-items-center">
          <label htmlFor="assign" className="form-label">
            Assign To
          </label>
          {errors.assign && <div className="text-danger small">{errors.assign}</div>}
                                    </div>
          <select
            id="assign"
            name="assign"
            className="form-select rounded-1"
            defaultValue=""
            value={assign}
            onChange={(e) => setAssign(e.target.value)}
            required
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
          <input id="attachments"
                 type="file"
                 className="d-none"
                 multiple
                 onChange={handleAddAttachment}
                 ref={fileInputRef}/>

          <div
            id="files-status"
            className="form-control d-flex align-items-center gap-2 p-0 rounded-1"
          >
            <span className="flex-grow-1 text-muted border-1 m-2 text-truncate font-size">
              {chosenFile}
            </span>
            <button
              type="button"
              id="files-clear"
              className="btn-close m-2"
              aria-label="Clear selected files"
              onClick={handleClearAttachments}
            ></button>
          </div>
        </div>
      </div>
      <div className="row my-3 mx-0">
        <input
          id="list-attachment"
          name="attachListField"
          className="form-control rounded-1"
          type="text"
          aria-label="Attachment list"
          value={attachments.map((newFile) => newFile.name).join(",")}
          readOnly={!(attachments.length > 0)}
        />
      </div>

      <div className="add-todo-btn-wrapper text-end">
        <button
          id="add-todo"
          type="submit"
          className="btn btn-primary rounded-1 font-size"
          onClick={handleSubmit}
        >
          + Add Todo
        </button>
      </div>
    </form>
  );
}
