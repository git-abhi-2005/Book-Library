import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [favourites, setFavourites] = useState([])
  const [currentView, setCurrentView] = useState('home')

  const addToFavourites = (book) => {
    if (!favourites.find(fav => fav.key === book.key)) {
      setFavourites([...favourites, book])
    }
  }

  const removeFromFavourites = (bookKey) => {
    setFavourites(favourites.filter(fav => fav.key !== bookKey))
  }

  useEffect(() => {

    const apiUrl = 'https://openlibrary.org/search.json?q=javascript'


    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        setBooks(data.docs || [])
        setLoading(false)
      })
      .catch(error => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <div className="app">
      <nav>
        <button onClick={() => setCurrentView('home')}>Home</button>
        <button onClick={() => setCurrentView('about')}>About</button>
        <button onClick={() => setCurrentView('favourites')}>Favourites</button>
      </nav>
      {currentView === 'home' && (
        <>
          <h1>Book Library</h1>
          <div className="books">
            {books.map((book, index) => (
              <div key={book.key || index} className="book">
                <h2>{book.title}</h2>
                <p>Author: {book.author_name ? book.author_name.join(', ') : 'Unknown'}</p>
                <p>First Issued: {book.first_publish_year || 'Unknown'}</p>
                <button onClick={() => addToFavourites(book)}>Add to Favourite</button>
              </div>
            ))}
          </div>
          {favourites.length > 0 && (
            <div className="favourites">
              <h2>Favourite Books</h2>
              <div className="books">
                {favourites.map((book) => (
                  <div key={book.key} className="book">
                    <h2>{book.title}</h2>
                    <p>Author: {book.author_name ? book.author_name.join(', ') : 'Unknown'}</p>
                    <p>First Issued: {book.first_publish_year || 'Unknown'}</p>
                    <button className="remove" onClick={() => removeFromFavourites(book.key)}>Remove from Favourite</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {currentView === 'about' && (
        <div className="about">
          <h1>About</h1>
          <p>This is a book library app built with React. It fetches books from the Open Library API and allows you to add them to your favourites.</p>
        </div>
      )}
      {currentView === 'favourites' && (
        <div className="favourites">
          <h1>Favourite Books</h1>
          {favourites.length > 0 ? (
            <div className="books">
              {favourites.map((book) => (
                <div key={book.key} className="book">
                  <h2>{book.title}</h2>
                  <p>Author: {book.author_name ? book.author_name.join(', ') : 'Unknown'}</p>
                  <p>First Issued: {book.first_publish_year || 'Unknown'}</p>
                  <button className="remove" onClick={() => removeFromFavourites(book.key)}>Remove from Favourite</button>
                </div>
              ))}
            </div>
          ) : (
            <p>No favourite books yet.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default App
