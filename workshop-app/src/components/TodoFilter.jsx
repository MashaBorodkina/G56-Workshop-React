import "./Custom.css";

export default function TodoFilter({filterStatus, sortOrder, onChangeFilter, onChangeSort}) {

    function handleFilterClick() {
        onChangeFilter();
    }

    function handleSortClick() {
        onChangeSort();
    }

  return (
    <form className="mb-4 mt-3 ms-md-5 mx-auto container-md todo-filter-width">
      <div
        id="todo-list-container"
        className="bg-white rounded-1 border border-1"
      >
        <div className="d-flex align-items-center px-2 py-2">
          <h2 className="fs-6 fw-semibold mb-0">Todos</h2>
          <div className="ms-auto d-flex align-items-center gap-1">
            {/* Filter Button */}
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm p-1"
              style={{ width: "1.55rem", height: "1.55rem" }}
              aria-label="Filter"
              onClick={handleFilterClick}
            >
              <i className="bi bi-funnel"></i>
            </button>
              <span className=" ms-2 badge text-bg-light">
                  {filterStatus === 'active' ? 'Active' : filterStatus === 'done' ? 'Done' : 'All'}
              </span>
            {/* Sort Button */}
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm p-1"
              style={{ width: "1.55rem", height: "1.55rem" }}
              aria-label="Sort"
              onClick={handleSortClick}
            >
              <i className="bi bi-sort-down"></i>
            </button>
              <span className="ms-2 badge text-bg-light">
                  {sortOrder === 'none' ? 'No sort' : sortOrder === 'asc' ? '↑' : '↓'}
              </span>
          </div>
        </div>
      </div>
    </form>
  );
}
