import Sidebar from "./Sidebar.jsx";

export default function Layout({ children }) {
  return (
    <div className="d-flex bg-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <main className="flex-grow-1 p-4 bg-white">{children}</main>
    </div>
  );
}
