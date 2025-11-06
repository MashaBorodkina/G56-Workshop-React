const Menu = [
  { icon: "bar-chart-line", name: "Dashboard", link: "#" },
  { icon: "people", name: "Users", link: "#" },
  { icon: "card-checklist", name: "Tasks", link: "#" },
  { icon: "gear", name: "Settings", link: "#" },
];

export default function Sidebar() {
  return (
    <aside className="bg-secondary text-white p-4" style={{ width: "250px" }}>
      {/* Logo Section */}
      <a href="#" className="d-flex align-items-start">
        <img
          src="/favicon.svg"
          alt="Logo"
          style={{ width: "40px", height: "40px" }}
        />
      </a>
      <ul className="nav flex-column mt-4">
        {Menu.map((item) => (
          <li key={item.name} className="nav-item mb-2">
            <a href={item.link} className="nav-link text-white">
              <i className={`bi bi-${item.icon} me-2`} aria-hidden="true"></i>
              <span>{item.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
