import { useMemo } from "react";
import { poems } from '../poems-data';
import Markdown from "react-markdown";

const Home = () => {
  // ✅ 日付でソート（降順: 新しい日付が先）
  const sortedPoems = useMemo(() => {
    return [...poems]
      .map((poem) => ({ ...poem, date: new Date(poem.date) })) // Dateオブジェクトに変換
      .sort((a, b) => b.date - a.date); // 降順ソート
  }, []);

  // ✅ 最新の作品（ソート済みの先頭）
  const featuredPoem = sortedPoems[0];

  // ✅ 最新の作品を除いたリスト
  const otherPoems = sortedPoems.slice(1);

  // ✅ 日付をフォーマットする関数
  const formatDate = (date) => date.toLocaleDateString("ja-JP");

  return (
    <>
    <div>
      <h1>Ashikaga avant-garde</h1>
      <p>Welcome to Kazuo's website!</p>
      <p>You can access to my works here.</p>
    </div>
    <div>
      <h2>New Poems</h2>
      {/* ✅ 最新の作品を直接表示 */}
      <section>
        <h3>{featuredPoem.title}</h3>
        <p>{formatDate(featuredPoem.date)}</p> {/* ✅ フォーマット済みの日付 */}
        <div><Markdown>{featuredPoem.content}</Markdown></div>
      </section>

      <hr />

      {/* ✅ 他の作品をリンクリストとして表示 */}
      <h2>Other Poems</h2>

      <ul>
        {otherPoems.map((poem) => (
          <li key={poem.slug}>
            <a href={`/poems/${poem.slug}/`}>{poem.title}</a> -{" "}
            {formatDate(poem.date)} {/* ✅ フォーマット済みの日付 */}
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default Home
