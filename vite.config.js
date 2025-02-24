import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import matter from "gray-matter";
import { marked } from "marked"; // ✅ MarkdownをHTMLに変換

// Get the current directory
const __dirname = dirname(fileURLToPath(import.meta.url));

const poemsDir = "./poems";
// const outputDir = "./poems"; // Where to generate HTML files

const poems = fs.readdirSync(poemsDir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const content = fs.readFileSync(path.join(poemsDir, file), "utf-8");
    //  const { data } = matter(content);
    const { data, content: mdContent } = matter(content); // Extract metadata & content
    return {
      slug: path.basename(file, ".md"),
      title: data.title || "Untitled",
      content: marked(mdContent), // ✅ MarkdownをHTMLに変換
    };
  });

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about/index.html"),
        ...Object.fromEntries(
          poems.map(({ slug }) => [`poems/${slug}`, `poems/${slug}/index.html`])
        ),
      },
    },
  },
  envPrefix: "VITE_", // ✅ Required for import.meta.env
  define: {
    "import.meta.env.VITE_POEMS": JSON.stringify(poems), // ✅ Pass as environment variable
  },
});
