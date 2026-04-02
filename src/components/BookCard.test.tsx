import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookCard from './BookCard';
import { Book } from '../types/Book';

describe('BookCard Component', () => {
  const mockBook: Book = {
    id: 1,
    title: 'Test Book',
    author: 'Test Author',
    subject: 'Science',
    price: 499,
    cover: 'https://example.com/cover.jpg'
  };

  const mockToggleWishlist = jest.fn();

  beforeEach(() => {
    mockToggleWishlist.mockClear();
  });

  test('renders book information correctly', () => {
    render(
      <BookCard
        book={mockBook}
        isInWishlist={false}
        onToggleWishlist={mockToggleWishlist}
      />
    );

    expect(screen.getByText('Test Book')).toBeInTheDocument();
    expect(screen.getByText('by Test Author')).toBeInTheDocument();
    expect(screen.getByText('Science')).toBeInTheDocument();
    expect(screen.getByText(/₹499/i)).toBeInTheDocument();
  });

  test('displays correct image', () => {
    render(
      <BookCard
        book={mockBook}
        isInWishlist={false}
        onToggleWishlist={mockToggleWishlist}
      />
    );

    const image = screen.getByAltText('Test Book') as HTMLImageElement;
    expect(image).toBeInTheDocument();
    expect(image.src).toBe('https://example.com/cover.jpg');
  });

  test('calls onToggleWishlist when wishlist button is clicked', () => {
    render(
      <BookCard
        book={mockBook}
        isInWishlist={false}
        onToggleWishlist={mockToggleWishlist}
      />
    );

    const wishlistButton = screen.getByRole('button', {
      name: /add to wishlist/i
    });
    fireEvent.click(wishlistButton);

    expect(mockToggleWishlist).toHaveBeenCalledTimes(1);
    expect(mockToggleWishlist).toHaveBeenCalledWith(1);
  });

  test('displays filled heart when book is in wishlist', () => {
    render(
      <BookCard
        book={mockBook}
        isInWishlist={true}
        onToggleWishlist={mockToggleWishlist}
      />
    );

    const wishlistButton = screen.getByRole('button', {
      name: /remove from wishlist/i
    });
    expect(wishlistButton).toHaveTextContent('❤️');
  });

  test('displays empty heart when book is not in wishlist', () => {
    render(
      <BookCard
        book={mockBook}
        isInWishlist={false}
        onToggleWishlist={mockToggleWishlist}
      />
    );

    const wishlistButton = screen.getByRole('button', {
      name: /add to wishlist/i
    });
    expect(wishlistButton).toHaveTextContent('🤍');
  });
});
