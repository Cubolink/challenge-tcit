import './App.css'
import PostList from './components/PostList'

function App() {
  return (
    <main className='posts-page'>
      <header className='page-header'>
        <h1>Posts</h1>
        <p>Create and manage your posts.</p>
      </header>

      <div className='posts-layout'>
        <section className='panel' aria-labelledby='create-heading'>
          <h2 id="create-heading">New post</h2>

          {/* PostForm will go here */}
        </section>

        <section className='panel' aria-labelledby='list-heading'>
          <h2 id="list-heading">Your posts</h2>
          {/* PostFilter will go here */}
          <PostList />
        </section>
      </div>
    </main>
  )
}

export default App
