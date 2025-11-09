const Menu = [
  { icon: "bar-chart-line", name: "Dashboard", link: "#" },
  { icon: "people", name: "Users", link: "#" },
  { icon: "card-checklist", name: "Tasks", link: "#" },
  { icon: "gear", name: "Settings", link: "#" },
];

export default function Sidebar() {
  return (
    <aside
      className="bg-secondary text-white p-4 d-flex flex-column max-md-vh-100"
      style={{ width: "300px" }}
    >
      {/* Logo Section */}
      <a href="#" className="d-flex align-items-start ps-1">
        <img
          src="/favicon.svg"
          alt="Logo"
          style={{ width: "30px", height: "30px" }}
        />
      </a>
      <ul className="nav flex-column mt-4 mt-lg-5 mb-sm-auto">
        {Menu.map((item) => (
          <li key={item.name} className="nav-item mb-2">
            <a href={item.link} className="nav-link text-white">
              <i className={`bi bi-${item.icon} me-2`} aria-hidden="true"></i>
              <span>{item.name}</span>
            </a>
          </li>
        ))}
      </ul>
      <span className="log-out ps-4 pb-5 mt-md-auto d-flex flex-column">
        Username<i className="bi bi-box-arrow-right "></i>
      </span>
    </aside>
  );
}
