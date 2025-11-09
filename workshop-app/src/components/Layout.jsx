import Sidebar from "./Sidebar.jsx";

export default function Layout({ children }) {
  return (
    <div
      className="d-flex flex-column flex-md-row bg-light"
      style={{ minHeight: "100vh" }}
    >
      <Sidebar />
      <main className="flex-grow-1 p-3 p-md-4 bg-white">{children}</main>
    </div>
  );
}
