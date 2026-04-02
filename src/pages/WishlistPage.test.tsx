import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import WishlistPage from '../pages/WishlistPage';

// Mock the hook
jest.mock('../hooks/useBooks', () => ({
  useBooks: () => [
    {
      id: 1,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      subject: 'Computer Science',
      price: 899,
      cover: 'https://example.com/1.jpg'
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      subject: 'Literature',
      price: 499,
      cover: 'https://example.com/2.jpg'
    },
    {
      id: 3,
      title: 'A Brief History of Time',
      author: 'Stephen Hawking',
      subject: 'Science',
      price: 399,
      cover: 'https://example.com/3.jpg'
    }
  ]
}));

describe('WishlistPage Component', () => {
  const renderWishlistPage = () => {
    return render(
      <BrowserRouter>
        <WishlistPage />
      </BrowserRouter>
    );
  };

  beforeEach(() => {
    localStorage.clear();
  });

  test('renders wishlist page title', () => {
    renderWishlistPage();
    expect(screen.getByText(/My Wishlist/i)).toBeInTheDocument();
  });

  test('shows empty state when wishlist is empty', () => {
    renderWishlistPage();
    expect(screen.getByText(/Your wishlist is empty/i)).toBeInTheDocument();
  });

  test('displays wishlist items from localStorage', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1, 2]));
    renderWishlistPage();
    
    expect(screen.getByText('Introduction to Algorithms')).toBeInTheDocument();
    expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument();
    expect(screen.queryByText('A Brief History of Time')).not.toBeInTheDocument();
  });

  test('shows book count in header', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1, 2, 3]));
    renderWishlistPage();
    
    expect(screen.getByText(/3 books saved/i)).toBeInTheDocument();
  });

  test('calculates and displays total price in INR', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1, 2])); // 899 + 499 = 1398
    const { container } = renderWishlistPage();
    
    // Check for INR formatting with rupee symbol
    const priceElements = container.querySelectorAll('*');
    let found = false;
    priceElements.forEach(el => {
      if (el.textContent?.includes('₹') && el.textContent?.includes('1,398')) {
        found = true;
      }
    });
    expect(found).toBe(true);
  });

  test('removes item from wishlist', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1, 2]));
    renderWishlistPage();
    
    const removeButtons = screen.getAllByLabelText(/remove from wishlist/i);
    fireEvent.click(removeButtons[0]);
    
    expect(screen.queryByText('Introduction to Algorithms')).not.toBeInTheDocument();
  });

  test('updates stored wishlist when item is removed', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1, 2]));
    renderWishlistPage();
    
    const removeButtons = screen.getAllByLabelText(/remove from wishlist/i);
    fireEvent.click(removeButtons[0]);
    
    const saved = JSON.parse(localStorage.getItem('bookbuddy-wishlist') || '[]');
    expect(saved).toEqual([2]);
  });

  test('persists wishlist updates to localStorage', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1, 2, 3]));
    renderWishlistPage();
    
    const removeButtons = screen.getAllByLabelText(/remove from wishlist/i);
    fireEvent.click(removeButtons[0]);
    
    const updated = JSON.parse(localStorage.getItem('bookbuddy-wishlist') || '[]');
    expect(updated).not.toContain(1);
    expect(updated).toContain(2);
    expect(updated).toContain(3);
  });

  test('displays book details in wishlist items', () => {
    localStorage.setItem('bookbuddy-wishlist', JSON.stringify([1]));
    renderWishlistPage();
    
    expect(screen.getByText('Introduction to Algorithms')).toBeInTheDocument(); // Title
    expect(screen.getByText('Computer Science')).toBeInTheDocument(); // Subject badge
    expect(screen.getByText(/₹899/)).toBeInTheDocument(); // Price in INR
  });

  test('displays Continue Shopping link', () => {
    renderWishlistPage();
    const link = screen.getByRole('link', { name: /Browse Books/i });
    expect(link).toBeInTheDocument();
    expect(link.getAttribute('href')).toBe('/');
  });

  test('shows empty state with Continue Shopping link', () => {
    renderWishlistPage();
    expect(screen.getByText(/Your wishlist is empty/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Browse Books/i })).toBeInTheDocument();
  });
});
