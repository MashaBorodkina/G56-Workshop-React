export default function Sidebar() {
  return (
    <aside className="bg-secondary text-white p-4" style={{ width: "250px" }}>
      <h2>Sidebar</h2>
      <ul className="list-unstyled">
        <li>
          <a href="#" className="text-white">
            Home
          </a>
        </li>
        <li>
          <a href="#" className="text-white">
            About
          </a>
        </li>
      </ul>
    </aside>
  );
}
