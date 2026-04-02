import React, { useState } from 'react';
import { Subject } from '../types/Book';

const AdminPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [cover, setCover] = useState('');
  const [subject, setSubject] = useState<Subject>('Science');
  const [message, setMessage] = useState('');

  const handleAddBook = () => {
    if (!title || !author || !price || !cover) {
      setMessage('Please fill all fields');
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author,
      price: Number(price),
      cover,
      subject
    };

    const existingBooks = JSON.parse(localStorage.getItem('bookbuddy-added-books') || '[]');
    existingBooks.push(newBook);

    localStorage.setItem('bookbuddy-added-books', JSON.stringify(existingBooks));

    setMessage('Book added successfully!');

    setTitle('');
    setAuthor('');
    setPrice('');
    setCover('');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Admin Panel - Add Book</h2>

      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Author Name"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Image URL"
        value={cover}
        onChange={e => setCover(e.target.value)}
      />
      <br /><br />

      <select value={subject} onChange={e => setSubject(e.target.value as Subject)}>
        <option>Science</option>
        <option>Literature</option>
        <option>History</option>
        <option>Mathematics</option>
        <option>Computer Science</option>
        <option>Business</option>
      </select>
      <br /><br />

      <button onClick={handleAddBook}>Add Book</button>

      {message && <p>{message}</p>}
    </div>
  );
};

export default AdminPage;