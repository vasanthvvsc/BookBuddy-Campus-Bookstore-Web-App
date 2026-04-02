import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
  const mockOnSearchChange = jest.fn();

  beforeEach(() => {
    mockOnSearchChange.mockClear();
  });

  test('renders search input', () => {
    render(<SearchBar searchTerm="" onSearchChange={mockOnSearchChange} />);

    const input = screen.getByPlaceholderText(/search by title or author/i);
    expect(input).toBeInTheDocument();
  });

  test('displays current search term', () => {
    render(
      <SearchBar searchTerm="React" onSearchChange={mockOnSearchChange} />
    );

    const input = screen.getByDisplayValue('React') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.value).toBe('React');
  });

  test('calls onSearchChange when input changes', () => {
    render(<SearchBar searchTerm="" onSearchChange={mockOnSearchChange} />);

    const input = screen.getByPlaceholderText(/search by title or author/i);
    fireEvent.change(input, { target: { value: 'TypeScript' } });

    expect(mockOnSearchChange).toHaveBeenCalledTimes(1);
    expect(mockOnSearchChange).toHaveBeenCalledWith('TypeScript');
  });

  test('has correct aria-label', () => {
    render(<SearchBar searchTerm="" onSearchChange={mockOnSearchChange} />);

    const input = screen.getByLabelText(/search books/i);
    expect(input).toBeInTheDocument();
  });
});
