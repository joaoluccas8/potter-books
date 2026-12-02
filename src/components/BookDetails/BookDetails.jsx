function BookDetails({ book }) {
  if (!book) {
    return (
      <p>Selecione um livro para visualizar os detalhes.</p>
    );
  }

  const date = new Date(book.releaseDate);

  const year = Number.isNaN(date.getTime())
    ? 'Ano não informado'
    : date.getFullYear();

  return (
    <article className="book-card">

      {book.cover ? (
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
        />
      ) : (
        <p>Capa não disponível.</p>
      )}

      <div>
        <h3>{book.title}</h3>

        <p>Ano de publicação: {year}</p>

        <p>{book.description || 'Descrição não disponível.'}</p>

        <p>
          Número de páginas: {book.pages ?? 'Não informado'}
        </p>
      </div>

    </article>
  );
}

export default BookDetails;
