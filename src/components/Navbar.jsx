export const Navbar = () => {
  return (
    <nav style={{ background: "#333", color: "#fff", padding: "10px" }}>
      <a href="/" style={{ color: "#fff", marginRight: "15px" }}>Home</a>
      <a href="/about/" style={{ color: "#fff", marginRight: "15px" }}>About</a>
      <a href="/poems/" style={{ color: "#fff" }}>Poems</a>
    </nav>
  );
}
