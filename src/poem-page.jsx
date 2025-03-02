import { Navbar } from "./components/Navbar"
import { createRoot } from "react-dom/client";

// ✅ React をマウントする
const reactRoot = document.getElementById("react-root");
if (reactRoot) {
  createRoot(reactRoot).render(<Navbar />);
}

export default Navbar;

