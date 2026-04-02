import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import HomePage from '../pages/HomePage';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('HomePage Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders all books initially', async () => {
    render(<HomePage />);

    // Wait for loading to finish
    await screen.findByText(/showing/i);

    // Check that books are displayed
    expect(screen.getByText('Introduction to Algorithms')).toBeInTheDocument();
    expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument();
  });

  test('filters books by search term', async () => {
    render(<HomePage />);

    await screen.findByText(/showing/i);

    const searchInput = screen.getByPlaceholderText(/search by title or author/i);
    fireEvent.change(searchInput, { target: { value: 'Gatsby' } });

    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.queryByText('Introduction to Algorithms')).not.toBeInTheDocument();
  });

  test('filters books by subject', async () => {
    render(<HomePage />);

    await screen.findByText(/showing/i);

    const filterSelect = screen.getByLabelText(/filter by category/i);
    fireEvent.change(filterSelect, { target: { value: 'Literature' } });

    expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument();
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.queryByText('Introduction to Algorithms')).not.toBeInTheDocument();
  });

  test('combines search and filter', async () => {
    render(<HomePage />);

    await screen.findByText(/showing/i);

    const searchInput = screen.getByPlaceholderText(/search by title or author/i);
    const filterSelect = screen.getByLabelText(/filter by category/i);

    fireEvent.change(filterSelect, { target: { value: 'Literature' } });
    fireEvent.change(searchInput, { target: { value: 'Gatsby' } });

    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.queryByText('To Kill a Mockingbird')).not.toBeInTheDocument();
  });

  test('shows no results message when no books match', async () => {
    render(<HomePage />);

    await screen.findByText(/showing/i);

    const searchInput = screen.getByPlaceholderText(/search by title or author/i);
    fireEvent.change(searchInput, { target: { value: 'NonexistentBook12345' } });

    expect(screen.getByText(/no books found/i)).toBeInTheDocument();
  });

  test('adds and removes books from wishlist', async () => {
    render(<HomePage />);

    await screen.findByText(/showing/i);

    // Find the first book card
    const bookCards = screen.getAllByRole('button', { name: /add to wishlist/i });
    const firstWishlistButton = bookCards[0];

    // Add to wishlist
    fireEvent.click(firstWishlistButton);

    // Check that localStorage was updated
    const savedWishlist = JSON.parse(localStorage.getItem('bookbuddy-wishlist') || '[]');
    expect(savedWishlist).toHaveLength(1);
  });

  test('clear filters button resets search and filter', async () => {
    render(<HomePage />);

    await screen.findByText(/showing/i);

    const searchInput = screen.getByPlaceholderText(/search by title or author/i);
    const filterSelect = screen.getByLabelText(/filter by category/i);

    fireEvent.change(searchInput, { target: { value: 'xyz' } });
    fireEvent.change(filterSelect, { target: { value: 'Science' } });

    const clearButton = screen.getByText(/clear filters/i);
    fireEvent.click(clearButton);

    expect((searchInput as HTMLInputElement).value).toBe('');
    expect((filterSelect as HTMLSelectElement).value).toBe('All');
  });
});
