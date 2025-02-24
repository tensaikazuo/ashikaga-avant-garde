import { poems } from "./poems-data";
// import React from "react";
import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react"

export default function PoemPage() {
  // const [slug, setSlug] = useState("");
  const [poem, setPoem] = useState(null);

  useEffect(() => {
    const pathSlug = window.location.pathname.split("/").slice(-2, -1)[0];
    // setSlug(pathSlug);
    setPoem(poems.find((p) => p.slug === pathSlug));
  }, []); // Run only on mount

  return poem ? (
    <article>
      <h1>{poem.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: poem.content }} />
    </article>
  ) : (
    <p>Poem not found</p>
  );
}

// ✅ Mount React
if (document.getElementById("root")) {
  console.log("🚀 Mounting React...");
  createRoot(document.getElementById("root")).render(<PoemPage />);
}
