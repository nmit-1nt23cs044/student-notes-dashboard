function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        background: "#1e293b",
        color: "white",
        padding: "20px",
        height: "100vh",
      }}
    >
      <h2>📚 Notes Dashboard</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ margin: "20px 0" }}>🏠 Home</li>
        <li style={{ margin: "20px 0" }}>📝 Notes</li>
        <li style={{ margin: "20px 0" }}>⭐ Favorites</li>
        <li style={{ margin: "20px 0" }}>⚙ Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;