import React, { useState, useEffect } from 'react';
import { Subject } from '../types/Book';
import { useBooks } from '../hooks/useBooks';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

const containerStyle: React.CSSProperties = { maxWidth: 1100, margin: '0 auto', padding: '1rem' };
const heroStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '1rem',
  padding: '2rem 1rem',
  borderRadius: 12,
  background: 'linear-gradient(180deg, rgba(71,86,216,0.95) 0%, rgba(103,127,250,0.9) 100%)',
  color: '#fff',
  boxShadow: '0 8px 24px rgba(67,84,225,0.12)'
};
const titleStyle: React.CSSProperties = { fontSize: '2rem', margin: 0, color: '#fff' };
const subtitleStyle: React.CSSProperties = { color: 'rgba(255,255,255,0.95)', marginTop: 8 };
const controlsStyle: React.CSSProperties = { display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' };
const noResultsStyle: React.CSSProperties = { textAlign: 'center', padding: '2rem' };
const resetBtnStyle: React.CSSProperties = { padding: '0.5rem 1rem', borderRadius: 6, border: 'none', background: '#fff', color: '#4756d8', fontWeight: 600 };
const resultsInfoStyle: React.CSSProperties = { marginBottom: '0.5rem' };
const gridStyle: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' };
const loadingStyle: React.CSSProperties = { textAlign: 'center', padding: '2rem' };
const errorStyle: React.CSSProperties = { color: '#b00020', textAlign: 'center', padding: '2rem' };

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<Subject>('All');
  const [sortOrder, setSortOrder] = useState('default');

  const [wishlist, setWishlist] = useState<{ id: number; qty: number }[]>([]);
  const [loaded, setLoaded] = useState(false);   // ⭐ prevents overwrite

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const books = useBooks();

  // ⭐ LOAD wishlist ONLY ONCE
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bookbuddy-wishlist');
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
      setLoaded(true);
      setLoading(false);
    } catch (err) {
      console.error('Error loading wishlist:', err);
      setError(true);
      setLoading(false);
    }
  }, []);

  // ⭐ SAVE ONLY AFTER LOADING COMPLETE
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify(wishlist));
  }, [wishlist, loaded]);

  // ⭐ HEART TOGGLE
  const toggleWishlist = (bookId: number) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === bookId);

      if (exists) {
        return prev.filter(item => item.id !== bookId);
      } else {
        return [...prev, { id: bookId, qty: 1 }];
      }
    });
  };

  // FILTER
  const filteredBooks = [...books].filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubject =
      selectedSubject === 'All' || book.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  // SORT
  if (sortOrder === 'low') {
    filteredBooks.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    filteredBooks.sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>Loading books...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={containerStyle}>
        <div style={errorStyle}>
          <h2>Oops! Something went wrong</h2>
          <p>We could not load the books. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h1 style={titleStyle}>Campus Bookstore</h1>
        <p style={subtitleStyle}>
          Find your next favorite book from our collection
        </p>
      </div>

      <div style={controlsStyle}>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <FilterBar
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
      </div>

      {filteredBooks.length === 0 ? (
        <div style={noResultsStyle}>
          <p>No books found matching your search criteria.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedSubject('All');
            }}
            style={resetBtnStyle}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div style={resultsInfoStyle}>
            Showing {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''}
          </div>

          <div style={gridStyle}>
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isInWishlist={wishlist.some(item => item.id === book.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HomePage;