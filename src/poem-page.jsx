import { createRoot } from "react-dom/client";

// ✅ ナビゲーションバーコンポーネント
const Navbar = () => {
  return (
    <nav style={{ background: "#333", color: "#fff", padding: "10px" }}>
      <a href="/" style={{ color: "#fff", marginRight: "15px" }}>Home</a>
      <a href="/about" style={{ color: "#fff" }}>About</a>
    </nav>
  );
}

// ✅ React をマウントする
const reactRoot = document.getElementById("react-root");
if (reactRoot) {
  createRoot(reactRoot).render(<Navbar />);
}

export default Navbar;

