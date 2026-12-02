import { useState } from 'react';
import './App.css';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(
        'https://potterapi-fedeperin.vercel.app/pt/books'
      );

      if (!response.ok) {
        throw new Error('Não foi possível consultar os livros.');
      }

      const data = await response.json();
      setBooks(data);

    } catch (err) {
      setError(err.message || 'Ocorreu um erro inesperado.');
      setBooks([]);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">

      <header className="header">
        <h1>Catálogo de Livros</h1>
        <h2>Harry Potter</h2>
        <p>Explore o universo mágico através dos livros.</p>
      </header>

      <main>
        <button
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar Livros'}
        </button>

        {loading && <p>Carregando livros...</p>}

        {error && <p className="error">{error}</p>}

        <section className="content">

          <div className="book-list">
            <h2>Lista de Livros</h2>

            {searched && !loading && !error && books.length === 0 && (
              <p>Nenhum livro encontrado.</p>
            )}

            <BookList
              books={books}
              onSelectBook={setSelectedBook}
            />
          </div>

          <div className="book-details">
            <h2>Detalhes do Livro</h2>

            <BookDetails book={selectedBook} />
          </div>

        </section>
      </main>

    </div>
  );
}

export default App;
