export default function AdminLayout({ children }) {
  return (
    <div className="admin-layout">
      <header className="p-4 bg-gray-800 text-white">Admin Panel</header>
      <main>{children}</main>
    </div>
  );
}
