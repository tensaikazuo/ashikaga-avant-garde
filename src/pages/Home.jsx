import { poems } from '../poems-data';

const Home = () => {
  // `date` を `Date` オブジェクトに変換
  const sortedPoems = [...poems]
    .map((poem) => ({
      ...poem,
      date: new Date(poem.date), // ここで Date に変換
    }))
    .sort((a, b) => b.date - a.date);
  return (
    <>
    <div>
      <h1>Ashikaga avant-garde</h1>
      <p>Welcome to Kazuo's website!</p>
      <p>You can access to my works here.</p>
    </div>
    <div>
      <h2>New Poems</h2>
      <ul>
        {sortedPoems.map((poem) => (
          <li key={poem.slug}>
            <a href={`/poems/${poem.slug}/index.html`}>
              {poem.title} ({poem.date.toLocaleDateString()})
            </a>
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default Home
