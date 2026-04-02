import React from 'react';
import { Book } from '../types/Book';

const cardStyle: React.CSSProperties = {
  background: 'white',
  borderRadius: 12,
  overflow: 'hidden',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
};

const imageContainerStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  height: 300,
  overflow: 'hidden',
  background: '#f5f5f5'
};

const imageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
};

const badgeStyle: React.CSSProperties = {
  position: 'absolute',
  top: 10,
  right: 10,
  background: 'rgba(102, 126, 234, 0.9)',
  color: 'white',
  padding: '0.25rem 0.75rem',
  borderRadius: 20,
  fontSize: '0.75rem',
  fontWeight: 600,
};

const contentStyle: React.CSSProperties = {
  padding: '1rem',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: 600,
  color: '#333',
  margin: '0 0 0.5rem 0',
  lineHeight: 1.4
};

const authorStyle: React.CSSProperties = {
  color: '#666',
  fontSize: '0.9rem',
  margin: '0 0 1rem 0',
  fontStyle: 'italic'
};

const footerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 'auto'
};

const priceStyle: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 700,
  color: '#667eea'
};

const wishlistBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  fontSize: '1.5rem',
  cursor: 'pointer',
  padding: '0.25rem',
  lineHeight: 1
};

const wishlistActiveStyle: React.CSSProperties = {
  transform: 'scale(1.15)'
};

interface BookCardProps {
  book: Book;
  isInWishlist: boolean;
  onToggleWishlist: (bookId: number) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, isInWishlist, onToggleWishlist }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/images/book-1.svg';
  };

  return (
    <div style={cardStyle}>
      <div style={imageContainerStyle}>
        <img
          src={book.cover}
          alt={book.title}
          style={imageStyle}
          onError={handleImageError}
        />
        <span style={badgeStyle}>{book.subject}</span>
      </div>
      <div style={contentStyle}>
        <h3 style={titleStyle}>{book.title}</h3>
        <p style={authorStyle}>by {book.author}</p>
        <div style={footerStyle}>
          <span style={priceStyle}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(book.price)}</span>
          <button
            onClick={() => onToggleWishlist(book.id)}
            style={{ ...wishlistBtnStyle, ...(isInWishlist ? wishlistActiveStyle : {}) }}
            aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {isInWishlist ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
