import { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("unread");

  // Book add karne ka function
  const addBook = (e) => {
    e.preventDefault();
    if (!title || !author) return;

    const newBook = { id: Date.now(), title, author, status };
    setBooks([...books, newBook]);

    setTitle("");
    setAuthor("");
    setStatus("unread");
  };

  // Book delete karne ka function
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>📚 My Book Tracker</h1>

      {/* Book Form */}
      <form onSubmit={addBook} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "6px" }}
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          style={{ marginRight: "10px", padding: "6px" }}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ marginRight: "10px", padding: "6px" }}
        >
          <option value="unread">Unread</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
        </select>
        <button type="submit" style={{ padding: "6px 12px" }}>
          Add Book
        </button>
      </form>

      {/* Book List */}
      <h2>My Bookshelf:</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {books.map((book) => (
          <li
            key={book.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
              padding: "8px 12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
            }}
          >
            <span>
              <strong>{book.title}</strong> by {book.author} —{" "}
              <em>{book.status}</em>
            </span>
            <button
              onClick={() => deleteBook(book.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
