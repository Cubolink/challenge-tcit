import './App.css'
import Icon from './components/Icon'
import PostsWorkspace from './components/PostsWorkspace'

function App() {
  return (
    <main className='posts-page'>
      <header className='page-header'>
        <div className="heading-icon" aria-hidden="true">
          <Icon name="document" />
        </div>
        <div>
          <h1>Posts</h1>
          <p>Crea, busca y organiza tus publicaciones.</p>
        </div>
      </header>
      <PostsWorkspace />
    </main>
  )
}

export default App
