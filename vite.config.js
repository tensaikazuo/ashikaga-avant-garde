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

const poemsDir = "./docs/poems";
const outputDir = "./poems"; // Where to generate HTML files

const poems = fs.readdirSync(poemsDir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const content = fs.readFileSync(path.join(poemsDir, file), "utf-8");
    const { data, content: mdContent } = matter(content); // Extract metadata & content
    const slug = path.basename(file, ".md");
    // ✅ `date` を ISO 8601 形式の文字列にする
    const date = data.date ? new Date(data.date).toISOString() : new Date().toISOString();
      
    // ✅ Ensure the directory exists
    const poemOutputDir = path.join(outputDir, slug);
    if (!fs.existsSync(poemOutputDir)) {
      fs.mkdirSync(poemOutputDir, { recursive: true });
    }

    // ✅ MarkdownをHTMLに変換
    const poemHtml = marked(mdContent);

    // ✅ Generate `index.html` for each poem
    fs.writeFileSync(
      path.join(poemOutputDir, "index.html"),
      `<!DOCTYPE html>
      <html lang="ja">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${data.title ? `${data.title} | Ashikaga avant-garde` : "Untitled"}</title>
        <link rel="stylesheet" href="/reset.css">
        <link rel="stylesheet" href="/main.css">
      </head>
      <body>
        <header id="react-root"></header> <!-- ✅ Reactのコンポーネントをマウントする場所 -->
        <article>
          <h1 class="Align-center">${data.title}</h1>
          ${poemHtml}
        </article>
        <nav class="Align-right">
          <a href="/poems/">Go to Poems</a>
        </nav>
        <footer><span>2025 © Ashikaga avant-garde</span></footer>
        <script type="module" src="/src/poem-page.jsx"></script> <!-- ✅ Reactのナビゲーションを追加 -->
      </body>
      </html>`
    );

    return {
      slug,
      title: data.title || "Untitled",
      content: mdContent,
      date: date, // ここで date プロパティを追加
    };
  });

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    manifest: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about/index.html"),
        poems: resolve(__dirname, "poems/index.html"),
        ...Object.fromEntries(
          poems.map(({ slug }) => [`poems/${slug}`, `poems/${slug}/index.html`])
        ),
      },
      output: {
        entryFileNames: 'assets/[name].js', // ✅ JSファイルのファイル名を固定化
        chunkFileNames: 'assets/[name].js', // ✅ チャンクのファイル名を固定化
        assetFileNames: 'assets/[name][extname]', // ✅ CSSや画像も固定
      },
    },
  },
  envPrefix: "VITE_", // ✅ Required for import.meta.env
  define: {
    "import.meta.env.VITE_POEMS": JSON.stringify(poems), // ✅ Pass as environment variable
  },
});
