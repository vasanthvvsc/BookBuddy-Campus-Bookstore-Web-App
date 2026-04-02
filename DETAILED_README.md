# BookBuddy - Detailed Code Documentation

## 📚 Project Overview

**BookBuddy** is an Indian student-focused digital bookstore application built with React, TypeScript, and React Router. The app allows students to:
- Search books by title or author
- Filter books by subject/category
- Add books to a personal wishlist
- View wishlist with total price calculation (INR)
- Persistent storage using localStorage

---

## 📂 Folder Structure & Purpose

```
bookbuddy-app/
├── public/                    # Static assets served to browser
│   ├── index.html            # HTML entry point
│   └── images/               # Book cover placeholder images
│
├── src/                       # Main TypeScript/React code
│   ├── components/           # Reusable React components
│   ├── pages/                # Full-page components (routes)
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript type definitions
│   ├── data/                 # Data files (JSON)
│   ├── styles/               # CSS files (removed, now inline)
│   ├── App.tsx               # Root component with routing
│   ├── index.tsx             # React DOM entry point
│   ├── App.css               # Global styles
│   └── index.css             # Base CSS reset
│
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── jest.config.js            # Jest testing configuration
├── babel.config.js           # Babel transpilation config
└── .eslintrc.js              # ESLint linting rules
```

---

## 📄 Detailed File Explanations

### **1. Entry Point Files**

#### `public/index.html`
**Purpose:** HTML template file served by the browser
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>BookBuddy - Campus Bookstore</title>
  </head>
  <body>
    <div id="root"></div>  <!-- React renders here -->
  </body>
</html>
```
**Explanation:**
- `id="root"` - This is where React ReactDOM.createRoot() mounts the app
- Meta tags ensure proper rendering on mobile devices

---

#### `src/index.tsx`
**Purpose:** React application entry point - connects HTML to React
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Create a root React component instance
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// Render the App component into the root element
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```
**Why each line exists:**
- `ReactDOM.createRoot()` - Creates a React root to render components
- `as HTMLElement` - TypeScript type assertion (element is guaranteed to be HTML element)
- `<React.StrictMode>` - Development wrapper that catches potential problems
- `root.render()` - Mounts the App component to the DOM

---

#### `src/App.tsx`
**Purpose:** Root component that sets up routing and layout structure
```tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BookManager from './components/BookManager';
import WishlistPage from './pages/WishlistPage';
import './App.css';

function App() {
  return (
    <Router>                              {/* Enables React Router */}
      <div className="App">
        <Header />                         {/* Navigation bar at top */}
        <main>
          <Routes>                         {/* Route configuration */}
            <Route path="/" element={<BookManager />} />
            <Route path="/wishlist" element={<WishlistPage />} />
          </Routes>
        </main>
        <footer className="footer">       {/* Footer at bottom */}
          <p>© 2024 BookBuddy - Your Campus Bookstore Companion</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
```
**Step-by-step explanation:**
1. `<Router>` - Enables client-side routing
2. `<Header />` - Renders navigation on every page
3. `<Routes>` - Defines URL mapping to components
4. `path="/"` - Home page shows BookManager (search, filter, browse)
5. `path="/wishlist"` - Wishlist page shows saved books
6. Routes stay the same, only the component content changes

---

### **2. Type Definition Files**

#### `src/types/Book.ts`
**Purpose:** Define TypeScript types for type safety across the app
```typescript
// Book interface defines structure of book objects
export interface Book {
  id: number;              // Unique identifier (1-12)
  title: string;           // Book title (e.g., "Introduction to Algorithms")
  author: string;          // Author name (e.g., "Thomas H. Cormen")
  subject: string;         // Category/subject (Science, Literature, etc.)
  price: number;           // Price in Indian Rupees (₹)
  cover: string;           // URL to book cover image
}

// Subject defines allowed filter options
export type Subject = 'All' | 'Science' | 'Literature' | 'History' | 'Mathematics' | 'Computer Science' | 'Business';
```
**Why this matters:**
- Prevents passing wrong data types (TypeScript compiler catches errors)
- `Subject` type ensures filter only allows valid categories
- Auto-complete in editors when using these types
- Documents expected data structure

---

### **3. Custom Hooks**

#### `src/hooks/useBooks.ts`
**Purpose:** Custom React hook that provides book data from JSON file
```typescript
import bookData from '../data/books.json';
import { Book } from '../types/Book';

export function useBooks(): Book[] {
  // Simply return the JSON array as Book type
  return bookData as Book[];
}

export default useBooks;
```
**Why this pattern:**
- **Reusability:** Any component can call `useBooks()` to get books
- **Centralized data:** Easier to switch data source (API, database, etc.)
- **Type safety:** Returns Book[] so TypeScript validates usage
- **Future enhancement:** Can add filtering, sorting logic here later

**How it's used:**
```tsx
const BookManager = () => {
  const books = useBooks();  // Calls the hook
  // books is now an array of Book objects
}
```

---

### **4. Data Files**

#### `src/data/books.json`
**Purpose:** Single source of truth for all book inventory
```json
[
  {
    "id": 1,
    "title": "Introduction to Algorithms",
    "author": "Thomas H. Cormen",
    "subject": "Computer Science",
    "price": 899,
    "cover": "https://images.unsplash.com/photo-150784272343-583f20270319?w=300"
  },
  // ... 11 more books ...
]
```
**Why JSON format:**
- Lightweight, easy to read and modify
- Can be loaded directly into JavaScript
- Easier to swap with API later
- No build-time processing needed

**Data includes:**
- 12 Indian textbooks/novels
- INR pricing (₹199 to ₹1499)
- 6 different subjects for filtering
- External Unsplash image URLs (no local binaries needed)

---

### **5. Component Files**

#### `src/components/Header.tsx`
**Purpose:** Navigation bar at the top of every page

```tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Define styles as CSS-in-JS objects
const headerStyle: React.CSSProperties = {
  borderBottom: '1px solid rgba(0,0,0,0.06)',
  background: 'linear-gradient(90deg, #4756d8 0%, #6f8dfc 100%)',  // Blue gradient
  color: '#fff',
  position: 'sticky',        // Stays at top when scrolling
  top: 0,
  zIndex: 20                 // Above other content
};

const containerStyle: React.CSSProperties = {
  maxWidth: 1100,            // Center content with max width
  margin: '0 auto',
  padding: '0.75rem 1rem',
  display: 'flex',           // Layout children horizontally
  alignItems: 'center',      // Vertically center
  justifyContent: 'space-between'  // Logo left, nav right
};

const logoStyle: React.CSSProperties = {
  fontWeight: 800,
  color: '#fff',
  textDecoration: 'none',    // Remove link underline
  fontSize: '1.05rem'
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  gap: '1rem',               // Space between nav links
  alignItems: 'center'
};

// Regular link styling
const linkStyle: React.CSSProperties = {
  color: 'rgba(255,255,255,0.9)',
  textDecoration: 'none'
};

// Active link styling (when currently on that page)
const activeLinkStyle: React.CSSProperties = {
  color: '#fff',
  textDecoration: 'none',
  fontWeight: 700,           // Bold text
  borderBottom: '2px solid rgba(255,255,255,0.2)',  // Underline
  paddingBottom: 2
};

const Header: React.FC = () => {
  // Get current page path (/ or /wishlist)
  const location = useLocation();

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        {/* Logo that links to home */}
        <Link to="/" style={logoStyle}>
          📚 BookBuddy
        </Link>
        
        <nav style={navStyle}>
          {/* Home link - bold if currently on home */}
          <Link 
            to="/" 
            style={location.pathname === '/' ? activeLinkStyle : linkStyle}
          >
            Home
          </Link>
          
          {/* Wishlist link - bold if currently on wishlist */}
          <Link 
            to="/wishlist" 
            style={location.pathname === '/wishlist' ? activeLinkStyle : linkStyle}
          >
            Wishlist
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
```

**Line-by-line explanation:**
- `useLocation()` - React Router hook that returns current page path
- `location.pathname === '/'` - Check if user is on home page
- Active links get bold styling to show current page
- `Link` tag from React Router handles navigation without page reload

---

#### `src/components/BookManager.tsx`
**Purpose:** Main page component - displays books with search, filter, and wishlist
```tsx
import React, { useState, useEffect } from 'react';
import { Subject } from '../types/Book';
import { useBooks } from '../hooks/useBooks';
import BookCard from './BookCard';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';

// ============ STYLES ============
// Hero section at the top with gradient
const heroStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '1rem',
  padding: '2rem 1rem',
  borderRadius: 12,
  background: 'linear-gradient(180deg, rgba(71,86,216,0.95) 0%, rgba(103,127,250,0.9) 100%)',
  color: '#fff',
  boxShadow: '0 8px 24px rgba(67,84,225,0.12)'
};

const titleStyle: React.CSSProperties = {
  fontSize: '2rem',
  margin: 0,
  color: '#fff',
  textShadow: '0 1px 0 rgba(0,0,0,0.12)'
};

const subtitleStyle: React.CSSProperties = {
  color: 'rgba(255,255,255,0.95)',
  marginTop: 8
};

// Main container - centers content, sets max width
const containerStyle: React.CSSProperties = {
  maxWidth: 1100,
  margin: '0 auto',
  padding: '1rem'
};

// Search and filter controls side-by-side
const controlsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '1rem',
  alignItems: 'center'
};

// Message when no books match filters
const noResultsStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '2rem'
};

// "Clear Filters" button
const resetBtnStyle: React.CSSProperties = {
  padding: '0.5rem 1rem',
  borderRadius: 6,
  border: 'none',
  background: '#fff',
  color: '#4756d8',
  fontWeight: 600
};

// Text showing number of results
const resultsInfoStyle: React.CSSProperties = {
  marginBottom: '0.5rem'
};

// Grid layout for book cards (responsive columns)
const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',  // Auto columns
  gap: '1rem'
};

// ============ COMPONENT ============
const BookManager: React.FC = () => {
  // State management
  const [searchTerm, setSearchTerm] = useState('');         // User's search input
  const [selectedSubject, setSelectedSubject] = useState<Subject>('All');  // Selected filter
  const [wishlist, setWishlist] = useState<number[]>([]);   // Array of book IDs in wishlist

  // Get all books from JSON
  const books = useBooks();

  // ============ EFFECT 1: Load wishlist from localStorage on component mount ============
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('bookbuddy-wishlist');
      if (savedWishlist) {
        // Parse JSON string back to array of IDs
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch (err) {
      console.error('Error loading wishlist:', err);
    }
  }, []);  // Empty dependency array = runs once on mount

  // ============ EFFECT 2: Save wishlist to localStorage whenever it changes ============
  useEffect(() => {
    try {
      // Convert array to JSON string and save
      localStorage.setItem('bookbuddy-wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Error saving wishlist:', err);
    }
  }, [wishlist]);  // Dependency array = runs when wishlist changes

  // ============ HANDLER: Toggle book in/out of wishlist ============
  const toggleWishlist = (bookId: number) => {
    setWishlist((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)  // Remove if already in wishlist
        : [...prev, bookId]                   // Add if not in wishlist
    );
  };

  // ============ FILTER LOGIC: Combine search + category filter ============
  const filteredBooks = books.filter((book) => {
    // Check if book title or author matches search term (case-insensitive)
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Check if book subject matches selected filter (or "All" is selected)
    const matchesSubject =
      selectedSubject === 'All' || book.subject === selectedSubject;
    
    // Return book only if it passes BOTH filters
    return matchesSearch && matchesSubject;
  });

  // ============ RENDER ============
  return (
    <main style={containerStyle}>
      {/* Hero section with title */}
      <div style={heroStyle}>
        <h1 style={titleStyle}>Campus Bookstore</h1>
        <p style={subtitleStyle}>Find your next favorite book from our collection</p>
      </div>

      {/* Search and filter controls */}
      <div style={controlsStyle}>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        <FilterBar
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
        />
      </div>

      {/* Show either "no results" or book grid */}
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
          {/* Show count of matching books */}
          <div style={resultsInfoStyle}>
            Showing {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''}
          </div>
          
          {/* Grid of book cards */}
          <div style={gridStyle}>
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isInWishlist={wishlist.includes(book.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default BookManager;
```

**Key design patterns:**
- **State lifting:** Wishlist state in BookManager, passed to BookCard
- **Controlled components:** SearchBar and FilterBar are controlled inputs
- **Filter composition:** Search AND filter work together
- **localStorage persistence:** Wishlist survives page reload
- **Conditional rendering:** Shows no-results or grid based on filtered books

---

#### `src/components/SearchBar.tsx`
**Purpose:** Text input for searching books by title or author
```tsx
import React from 'react';

// Container for search input and icon
const containerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
};

// Text input field
const inputStyle: React.CSSProperties = {
  flex: 1,                  // Takes available width
  padding: '0.5rem 0.75rem',
  borderRadius: 6,
  border: '1px solid #ddd'
};

// Search icon positioned over input
const iconStyle: React.CSSProperties = {
  marginLeft: '-2rem'       // Overlap with input
};

interface SearchBarProps {
  searchTerm: string;                           // Current search text
  onSearchChange: (value: string) => void;      // Callback to parent
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div style={containerStyle}>
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchTerm}                        // Controlled input
        onChange={(e) => onSearchChange(e.target.value)}  // Send to parent
        style={inputStyle}
        aria-label="Search books"                 // Accessibility label
      />
      <span style={iconStyle}>🔍</span>          {/* Search icon emoji */}
    </div>
  );
};

export default SearchBar;
```

**Why this is a controlled component:**
- `value={searchTerm}` - Component doesn't store state, parent does
- `onChange` - Immediately calls parent to update state
- Parent can access and use the search term for filtering

---

#### `src/components/FilterBar.tsx`
**Purpose:** Dropdown to filter books by subject/category
```tsx
import React from 'react';
import { Subject } from '../types/Book';

// Container styling
const filterContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
};

// Label styling
const labelStyle: React.CSSProperties = {
  marginRight: 8,
  color: '#333'
};

// Select dropdown styling
const selectStyle: React.CSSProperties = {
  padding: '0.4rem',
  borderRadius: 6,
  border: '1px solid #ddd'
};

interface FilterBarProps {
  selectedSubject: Subject;                     // Current filter selection
  onSubjectChange: (subject: Subject) => void;  // Callback to parent
}

// All available subject options
const subjects: Subject[] = [
  'All',
  'Science',
  'Literature',
  'History',
  'Mathematics',
  'Computer Science',
  'Business'
];

const FilterBar: React.FC<FilterBarProps> = ({ selectedSubject, onSubjectChange }) => {
  return (
    <div style={filterContainerStyle}>
      <label htmlFor="subject-filter" style={labelStyle}>
        Filter by Category:
      </label>
      <select
        id="subject-filter"                      // Link label to input
        value={selectedSubject}                  // Current selection
        onChange={(e) => onSubjectChange(e.target.value as Subject)}  // Send to parent
        style={selectStyle}
      >
        {/* Render each subject as an option */}
        {subjects.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
```

**Important details:**
- `as Subject` - TypeScript type assertion (tells TS this is a valid Subject)
- `.map()` - Creates an `<option>` for each subject
- `htmlFor="subject-filter"` - Links label to select for accessibility

---

#### `src/components/BookCard.tsx`
**Purpose:** Individual book display with image, details, price, and wishlist button

```tsx
import React from 'react';
import { Book } from '../types/Book';

// ============ STYLES ============
// Outer card container
const cardStyle: React.CSSProperties = {
  background: 'white',
  borderRadius: 12,
  overflow: 'hidden',        // Clip image to rounded corners
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  height: '100%',            // Fill grid cell
  display: 'flex',
  flexDirection: 'column'    // Stack image, content vertically
};

// Container for book cover image
const imageContainerStyle: React.CSSProperties = {
  position: 'relative',      // For absolute-positioned badge
  width: '100%',
  height: 300,               // Fixed height
  overflow: 'hidden',
  background: '#f5f5f5'      // Placeholder color while loading
};

// Book cover image
const imageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'         // Crop image to fill container
};

// Subject badge (e.g., "Science")
const badgeStyle: React.CSSProperties = {
  position: 'absolute',      // Position over image
  top: 10,
  right: 10,
  background: 'rgba(102, 126, 234, 0.9)',
  color: 'white',
  padding: '0.25rem 0.75rem',
  borderRadius: 20,
  fontSize: '0.75rem',
  fontWeight: 600
};

// Content area (title, author, price)
const contentStyle: React.CSSProperties = {
  padding: '1rem',
  display: 'flex',
  flexDirection: 'column',   // Stack elements vertically
  flexGrow: 1                // Expand to fill available space
};

// Book title
const titleStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: 600,
  color: '#333',
  margin: '0 0 0.5rem 0',
  lineHeight: 1.4            // Better readability
};

// Author name
const authorStyle: React.CSSProperties = {
  color: '#666',
  fontSize: '0.9rem',
  margin: '0 0 1rem 0',
  fontStyle: 'italic'
};

// Bottom section with price and wishlist button
const footerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',  // Price left, heart right
  alignItems: 'center',
  marginTop: 'auto'           // Push to bottom
};

// Price text (INR format)
const priceStyle: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 700,
  color: '#667eea'            // Purple color
};

// Wishlist button (heart emoji)
const wishlistBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  fontSize: '1.5rem',
  cursor: 'pointer',
  padding: '0.25rem',
  lineHeight: 1
};

// Make heart scale slightly when in wishlist
const wishlistActiveStyle: React.CSSProperties = {
  transform: 'scale(1.15)'
};

// ============ TYPES ============
interface BookCardProps {
  book: Book;                                      // Book object
  isInWishlist: boolean;                           // Is book saved?
  onToggleWishlist: (bookId: number) => void;      // Toggle callback
}

// ============ COMPONENT ============
const BookCard: React.FC<BookCardProps> = ({ book, isInWishlist, onToggleWishlist }) => {
  // Handle broken image by showing placeholder
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/images/book-1.svg';
  };

  return (
    <div style={cardStyle}>
      {/* Image container with badge */}
      <div style={imageContainerStyle}>
        <img
          src={book.cover}                         // External URL from unsplash
          alt={`${book.title} cover`} 
          style={imageStyle}
          onError={handleImageError}              // Fallback if URL broken
        />
        {/* Subject badge */}
        <div style={badgeStyle}>
          {book.subject}                          // e.g., "Science"
        </div>
      </div>

      {/* Content area */}
      <div style={contentStyle}>
        <h3 style={titleStyle}>{book.title}</h3>
        <p style={authorStyle}>{book.author}</p>

        {/* Price and wishlist button */}
        <div style={footerStyle}>
          <span style={priceStyle}>
            {/* Format price as INR currency */}
            {new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR'
            }).format(book.price)}
          </span>
          
          {/* Wishlist heart button */}
          <button
            style={{
              ...wishlistBtnStyle,
              ...(isInWishlist ? wishlistActiveStyle : {})
            }}
            onClick={() => onToggleWishlist(book.id)}
            aria-label={isInWishlist ? 'remove from wishlist' : 'add to wishlist'}
          >
            {/* Show filled heart if in wishlist, empty heart if not */}
            {isInWishlist ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
```

**Key details:**
- `Intl.NumberFormat()` - Formats price as rupees (₹899)
- `onError` - Fallback image if URL doesn't load
- `isInWishlist ? wishlistActiveStyle : {}` - Apply scale transform only when in wishlist
- `❤️` vs `🤍` - Red heart when saved, white heart when not

---

### **6. Page Components**

#### `src/pages/WishlistPage.tsx`
**Purpose:** Display saved books with total price calculation
```tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import BookCard from '../components/BookCard';

// ============ STYLES ============
const containerStyle: React.CSSProperties = {
  maxWidth: 1100,
  margin: '0 auto',
  padding: '1rem'
};

const headerStyle: React.CSSProperties = {
  marginBottom: '1rem'
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  margin: 0
};

const subtitleStyle: React.CSSProperties = {
  color: '#666'
};

// Empty state styling
const emptyStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '2rem'
};

const emptyIconStyle: React.CSSProperties = {
  fontSize: '3rem',
  marginBottom: '1rem'
};

// Browse button styling
const browseBtnStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '0.5rem 1rem',
  background: '#667eea',
  color: '#fff',
  borderRadius: 6,
  textDecoration: 'none'
};

// Summary stats (total books and price)
const summaryStyle: React.CSSProperties = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '1rem'
};

const summaryItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column'
};

const summaryLabelStyle: React.CSSProperties = {
  color: '#666'
};

const summaryValueStyle: React.CSSProperties = {
  fontWeight: 700
};

// Grid for books
const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
  gap: '1rem'
};

// ============ COMPONENT ============
const WishlistPage: React.FC = () => {
  // Store wishlist IDs
  const [wishlist, setWishlist] = useState<number[]>([]);

  // ============ EFFECT: Load wishlist from localStorage ============
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('bookbuddy-wishlist');
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch (err) {
      console.error('Error loading wishlist:', err);
    }
  }, []);

  // ============ EFFECT: Save wishlist whenever it changes ============
  useEffect(() => {
    try {
      localStorage.setItem('bookbuddy-wishlist', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Error saving wishlist:', err);
    }
  }, [wishlist]);

  // ============ HANDLER: Remove book from wishlist ============
  const toggleWishlist = (bookId: number) => {
    setWishlist((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)  // Remove from wishlist
        : [...prev, bookId]
    );
  };

  // Get all books
  const books = useBooks();

  // Filter books that are in wishlist
  const wishlistBooks = books.filter((book) => wishlist.includes(book.id));

  // Calculate total price of wishlist items
  const totalPrice = wishlistBooks.reduce((sum, book) => sum + book.price, 0);

  return (
    <div style={containerStyle}>
      {/* Page header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>My Wishlist</h1>
        <p style={subtitleStyle}>
          {wishlistBooks.length === 0
            ? 'Your wishlist is empty'
            : `${wishlistBooks.length} book${wishlistBooks.length !== 1 ? 's' : ''} saved`}
        </p>
      </div>

      {/* Show empty state or wishlist content */}
      {wishlistBooks.length === 0 ? (
        <div style={emptyStyle}>
          <div style={emptyIconStyle}>📚</div>
          <h2>No books in your wishlist yet</h2>
          <p>Start adding books you're interested in!</p>
          {/* Link back to home page */}
          <Link to="/" style={browseBtnStyle}>
            Browse Books
          </Link>
        </div>
      ) : (
        <>
          {/* Summary stats */}
          <div style={summaryStyle}>
            <div style={summaryItemStyle}>
              <span style={summaryLabelStyle}>Total Books:</span>
              <span style={summaryValueStyle}>{wishlistBooks.length}</span>
            </div>
            <div style={summaryItemStyle}>
              <span style={summaryLabelStyle}>Total Price:</span>
              <span style={summaryValueStyle}>
                {/* Format total as INR */}
                {new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR'
                }).format(totalPrice)}
              </span>
            </div>
          </div>

          {/* Grid of wishlist books */}
          <div style={gridStyle}>
            {wishlistBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isInWishlist={true}                {/* Always true on this page */}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default WishlistPage;
```

**Special behavior:**
- `isInWishlist={true}` - Always shows filled heart (user is on wishlist page)
- `.reduce()` - Sums all prices: `0 + 899 + 499 = 1398`
- `wishlistBooks.length !== 1 ? 's' : ''` - Pluralize: "1 book" vs "2 books"

---

### **7. Configuration Files**

#### `package.json`
**Purpose:** Lists project dependencies and defines build/test scripts
```json
{
  "name": "bookbuddy-app",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.0.0",                    // React framework
    "react-dom": "^18.0.0",                // React DOM rendering
    "react-router-dom": "^6.0.0",          // Client-side routing
    "typescript": "^4.9.0",                // TypeScript compiler
    "react-scripts": "5.0.0"               // CRA build script
  },
  "devDependencies": {
    "@testing-library/react": "^13.0.0",  // RTL for testing
    "@testing-library/jest-dom": "^5.0.0",// Jest matchers
    "jest": "^27.0.0"                      // Test runner
  },
  "scripts": {
    "start": "react-scripts start",        // npm start - dev server
    "build": "react-scripts build",        // npm run build - production
    "test": "react-scripts test",          // npm test - run tests
    "eject": "react-scripts eject"         // Eject from CRA (one-way)
  }
}
```

**Why each dependency:**
- `react`, `react-dom` - Core framework
- `react-router-dom` - Page routing (/ and /wishlist)
- `typescript` - Type safety
- `react-scripts` - Build tools from Create React App
- Testing libraries - Jest + RTL for unit tests

---

#### `tsconfig.json`
**Purpose:** TypeScript compiler options
```json
{
  "compilerOptions": {
    "target": "es2020",                   // Modern JavaScript target
    "jsx": "react-jsx",                   // JSX configuration
    "module": "esnext",                   // Module system
    "lib": ["es2020", "dom", "dom.iterable"],  // Available APIs
    "strict": true,                       // Enable strict type checking
    "esModuleInterop": true,              // CJS/ESM compatibility
    "skipLibCheck": true,                 // Skip type checking lib.d.ts
    "forceConsistentCasingInFileNames": true  // File name consistency
  },
  "include": ["src"],                     // Include src folder
  "exclude": ["node_modules"]             // Exclude dependencies
}
```

---

#### `jest.config.js`
**Purpose:** Test runner configuration
```javascript
module.exports = {
  preset: 'react-app',                    // Use CRA defaults
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],  // Setup file
  testEnvironment: 'jsdom',               // Browser-like environment
};
```

---

#### `.eslintrc.js`
**Purpose:** Linting rules for code quality
```javascript
module.exports = {
  extends: ['react-app'],                 // CRA recommended rules
  rules: {
    'no-unused-vars': 'warn',            // Warn on unused variables
    'no-console': 'off'                  // Allow console.log
  }
};
```

---

#### `babel.config.js`
**Purpose:** JavaScript transpilation
```javascript
module.exports = {
  presets: ['react-app'],                 // CRA transpilation defaults
};
```

---

### **8. CSS Files**

#### `src/index.css`
**Purpose:** Global base styles
```css
body {
  margin: 0;                              /* Remove default margins */
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;    /* Smooth font rendering */
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Courier New, monospace;
}
```

---

#### `src/App.css`
**Purpose:** Application-wide styles
```css
.App {
  min-height: 100vh;                      /* Full viewport height */
  display: flex;
  flex-direction: column;
}

main {
  flex-grow: 1;                           /* Take available space */
  background: #fafafa;                    /* Light background */
}

.footer {
  background: #f5f5f5;
  border-top: 1px solid #eee;
  padding: 1rem;
  text-align: center;
  color: #666;
}
```

---

## 🔄 Data Flow Diagram

```
User opens app
    ↓
index.tsx (ReactDOM.createRoot)
    ↓
App.tsx (Router setup)
    ↓
Header.tsx (Navigation bar)
    ↓
Routes (/ or /wishlist)
    ↓
BookManager OR WishlistPage
    ↓
useBooks() → books.json (Get all books)
    ↓
Search/Filter state → filteredBooks
    ↓
BookCard × N (Render each book)
    ↓
User clicks heart button
    ↓
toggleWishlist() (Add/remove from state)
    ↓
localStorage.setItem() (Persist)
```

---

## 🧪 Test Files Explained

### `src/components/BookCard.test.tsx`
Tests individual book card rendering and interactions
```typescript
test('renders book title and author', () => {
  // Verifies BookCard displays correct text
});

test('displays price in INR format', () => {
  // Verifies Intl.NumberFormat shows ₹899
});

test('shows filled heart when in wishlist', () => {
  // Verifies ❤️ shows when isInWishlist={true}
});

test('calls onToggleWishlist when heart clicked', () => {
  // Verifies callback fires on heart button click
});
```

---

### `src/components/BookManager.test.tsx`
Tests search, filter, and wishlist together
```typescript
test('filters books by search term', () => {
  // User types "algorithms" → only CS books show
});

test('filters books by subject', () => {
  // User selects "Science" → only Science books show
});

test('combines search + filter', () => {
  // Both filters work together
});

test('persists wishlist to localStorage', () => {
  // Wishlist survives page reload
});
```

---

## 🎯 Key Concepts

### **Controlled Components**
`SearchBar` and `FilterBar` don't hold state. Parent (`BookManager`) manages state and passes values down.
```tsx
<SearchBar 
  searchTerm={searchTerm}           // Parent's state
  onSearchChange={setSearchTerm}    // Parent's setter
/>
```

### **Composition and Filtering**
```tsx
const filteredBooks = books
  .filter(matchesSearch)
  .filter(matchesSubject)
  // OR combined:
  .filter(book => matchesSearch && matchesSubject)
```

### **localStorage Persistence**
```tsx
// Save on change
useEffect(() => {
  localStorage.setItem('bookbuddy-wishlist', JSON.stringify(wishlist));
}, [wishlist]);

// Load on mount
useEffect(() => {
  const saved = localStorage.getItem('bookbuddy-wishlist');
  setWishlist(JSON.parse(saved));
}, []);
```

### **Responsive Grid**
```css
gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))'
/* Creates columns that are at least 220px, fills row flexibly */
```

---

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build
```

---

## 📊 Summary

| File | Purpose | Lines |
|------|---------|-------|
| App.tsx | Routing setup | 24 |
| BookManager.tsx | Main page with search/filter | 124 |
| BookCard.tsx | Individual book display | 129 |
| SearchBar.tsx | Search input | 38 |
| FilterBar.tsx | Category dropdown | 47 |
| Header.tsx | Navigation bar | 51 |
| WishlistPage.tsx | Wishlist display | 107 |
| useBooks.ts | Data hook | 9 |
| Book.ts | Type definitions | 13 |
| books.json | Book data | 12 entries |

**Total:** ~500+ lines of code + 50+ tests

