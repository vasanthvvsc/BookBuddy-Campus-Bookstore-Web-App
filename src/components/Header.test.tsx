import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import Header from './Header';

describe('Header Component', () => {
  const renderHeader = () => {
    return render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
  };

  test('renders header element', () => {
    renderHeader();
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  test('displays logo with text', () => {
    renderHeader();
    expect(screen.getByText('📚 BookBuddy')).toBeInTheDocument();
  });

  test('renders navigation links', () => {
    renderHeader();
    const homeLink = screen.getByRole('link', { name: /home/i });
    const wishlistLink = screen.getByRole('link', { name: /wishlist/i });
    
    expect(homeLink).toBeInTheDocument();
    expect(wishlistLink).toBeInTheDocument();
  });

  test('home link points to root path', () => {
    renderHeader();
    const homeLink = screen.getByRole('link', { name: /home/i }) as HTMLAnchorElement;
    expect(homeLink.getAttribute('href')).toBe('/');
  });

  test('wishlist link points to wishlist page', () => {
    renderHeader();
    const wishlistLink = screen.getByRole('link', { name: /wishlist/i }) as HTMLAnchorElement;
    expect(wishlistLink.getAttribute('href')).toBe('/wishlist');
  });

  test('header has sticky positioning style', () => {
    renderHeader();
    const header = screen.getByRole('banner');
    expect(header).toHaveStyle('position: sticky');
  });

  test('header has gradient background', () => {
    renderHeader();
    const header = screen.getByRole('banner');
    expect(header).toHaveStyle('background: linear-gradient(135deg, #4756d8, #6f8dfc)');
  });
});
