const Menu = [
  { logo: "#", name: "Dashboard", link: "#" },
  { logo: "#", name: "Users", link: "#" },
  { logo: "#", name: "Tasks", link: "#" },
  { logo: "#", name: "Settings", link: "#" },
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
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
