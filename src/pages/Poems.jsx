import { useMemo } from "react";
import { Navbar } from "../components/Navbar"
import { poems } from '../poems-data';

const Poems = () => {
  // ✅ 日付でソート（降順: 新しい日付が先）
  const sortedPoems = useMemo(() => {
    return [...poems]
      .map((poem) => ({ ...poem, date: new Date(poem.date) })) // Dateオブジェクトに変換
      .sort((a, b) => b.date - a.date); // 降順ソート
  }, []);
  const formatDate = (date) => date.toLocaleDateString("ja-JP");

  return (
    <>
    <header>
      <Navbar />
    </header>
    <div lang="en">
      <h1 className="Align-center">Poems</h1>
      <p>詩作品のアーカイブはこちらから。</p>
      <p>Here is an archive of my poetical works.</p>
    </div>
    <div>
      <ol reversed>
        {sortedPoems.map((poem) => (
          <li key={poem.slug}>
            <a href={`/poems/${poem.slug}/`}>{poem.title}</a> -{" "}
            {formatDate(poem.date)} {/* ✅ フォーマット済みの日付 */}
          </li>
        ))}
      </ol>
    </div>
    </>
  )
}

export default Poems
