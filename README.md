# 📚 BookBuddy - Campus Bookstore Web App

A modern, interactive React + TypeScript application for browsing campus bookstore inventory with search, filtering, and wishlist features.

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Extract the ZIP file** to your desired location

2. **Open Terminal/Command Prompt** and navigate to the project folder:
   ```bash
   cd path/to/bookbuddy-app
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```
   This will download all required packages. It may take a few minutes.

4. **Start the development server**:
   ```bash
   npm start
   ```
   The app will automatically open in your browser at http://localhost:3000

## 🎯 Features

✅ **Homepage** - Browse all available books in a responsive grid  
✅ **Search** - Find books by title or author  
✅ **Filter** - Filter by subject/category  
✅ **Wishlist** - Save your favorite books (persists in browser)  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Error Handling** - Graceful fallbacks for missing data  
✅ **Testing** - Comprehensive test suite included

## 📁 Project Structure

```
bookbuddy-app/
├── public/
│   ├── index.html          # Main HTML file
│   └── manifest.json       # PWA configuration
├── src/
│   ├── components/         # Reusable components
│   │   ├── BookCard.tsx
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   └── FilterBar.tsx
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   └── WishlistPage.tsx
│   ├── data/              # Mock data
│   │   └── books.ts
│   ├── types/             # TypeScript types
│   │   └── Book.ts
│   ├── styles/            # CSS modules
│   │   └── (various .module.css files)
│   ├── App.tsx            # Main app component
│   └── index.tsx          # Entry point
├── package.json           # Dependencies
└── README.md             # This file
```

## 🧪 Running Tests

Run the test suite:
```bash
npm test
```

Press `a` to run all tests, or follow the interactive prompts.

## 🛠️ Available Scripts

- `npm start` - Start development server
- `npm test` - Run tests in watch mode
- `npm run build` - Create production build
- `npm run eject` - Eject from Create React App (⚠️ irreversible)

## 📝 How to Use

1. **Browse Books** - View all books on the homepage
2. **Search** - Type in the search bar to find specific books
3. **Filter** - Select a category from the dropdown
4. **Add to Wishlist** - Click the heart icon on any book card
5. **View Wishlist** - Click "Wishlist" in the navigation

## 🎨 Technologies Used

- React 18
- TypeScript
- React Router
- CSS Modules
- Jest & React Testing Library

## 💡 Beginner Tips

- All book data is in `src/data/books.ts` - add more books here!
- Styles are in CSS modules (`.module.css` files)
- Each component has a corresponding test file (`.test.tsx`)
- Wishlist data is saved in browser localStorage

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill the process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or start on a different port
PORT=3001 npm start
```

**Dependencies not installing?**
```bash
# Clear npm cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Router Docs](https://reactrouter.com/)

## 📄 License

MIT License - Free to use for learning and educational purposes.

---

Built with ❤️ for students by students
