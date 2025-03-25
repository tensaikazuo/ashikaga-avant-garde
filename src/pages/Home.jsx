import { useMemo } from "react";
import { Navbar } from "../components/Navbar"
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
  const featuredPoems = sortedPoems.slice(0, 5);

  // ✅ 最新の作品を除いたリスト
  const otherPoems = sortedPoems.slice(5);

  // ✅ 日付をフォーマットする関数
  const formatDate = (date) => date.toLocaleDateString("ja-JP");

  return (
    <>
    <header>
      <Navbar />
    </header>
    <div lang="en">
      <h1 class="Align-center">Ashikaga avant-garde</h1>
      <p>
        一夫のウェブサイトへようこそ。<br />
        作品をお楽しみください。
      </p>
      <p>
        Welcome to Kazuo's website!<br />
        You can access my works here.
      </p>
    </div>
    <div>
      <h2>New Poems</h2>
      {/* ✅ 最新の作品を直接表示 */}
      {featuredPoems.map((poem, index, array) => (
        <>
        <section key={poem.slug}>
          <h3 class="Align-center">{poem.title}</h3>
          <div><Markdown>{poem.content}</Markdown></div>
          <p class="Txt-size-s Align-right">{formatDate(poem.date)}</p> {/* ✅ フォーマット済みの日付 */}
        </section>
        {index !== array.length - 1 && <hr />}
        </>
      ))}
      <div class="Align-right">
        <a href="/poems/">Go to Poems</a>
      </div>
    </div>
    </>
  )
}

export default Home
