import React, { useState, useEffect } from 'react';
import { useBooks } from '../hooks/useBooks';

const WishlistPage: React.FC = () => {
  const books = useBooks();
 const [wishlist, setWishlist] = useState<{ id: number; qty: number }[]>([]);
const [loaded, setLoaded] = useState(false);

useEffect(() => {
  const saved = localStorage.getItem('bookbuddy-wishlist');
  if (saved) {
    setWishlist(JSON.parse(saved));
  }
  setLoaded(true);
}, []);

useEffect(() => {
  if (loaded) {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify(wishlist));
  }
}, [wishlist, loaded]);

  const increaseQty = (id: number) => {
    setWishlist(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number) => {
    setWishlist(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter(item => item.qty > 0)
    );
  };

  // MATCH BOOK DATA
const wishlistBooks = wishlist.map(item => {
  const book = books.find((b: any)=> String(b.id) === String(item.id));
  return book ? { ...book, qty: item.qty } : null;
}).filter(Boolean);

  const totalPrice = wishlistBooks.reduce(
    (sum, book: any) => sum + book.price * book.qty,
    0
  );

  return (
    <div style={{ padding: '1rem' }}>
      <h2>My Wishlist</h2>

      {wishlistBooks.length === 0 && <p>No books added yet.</p>}

      {wishlistBooks.map((book: any) => (
        <div key={book.id} style={{ marginBottom: '1rem' }}>
          <strong>{book.title}</strong> - ₹{book.price}

          <div>
            <button onClick={() => decreaseQty(book.id)}>-</button>
            <span style={{ margin: '0 10px' }}>{book.qty}</span>
            <button onClick={() => increaseQty(book.id)}>+</button>
          </div>
        </div>
      ))}

      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
};

export default WishlistPage;