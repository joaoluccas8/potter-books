function BookList({ books, onSelectBook }) {
  return (
    <ul className="books">

      {books.map((book) => {
        const date = new Date(book.releaseDate);
        const year = Number.isNaN(date.getTime())
          ? 'Ano não informado'
          : date.getFullYear();

        return (
          <li key={book.number}>
            <button
              className="book-item"
              onClick={() => onSelectBook(book)}
            >
              <strong>{book.title}</strong>
              <span>{year}</span>
            </button>
          </li>
        );
      })}

    </ul>
  );
}

export default BookList;
