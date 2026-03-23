# Book Library Web App

A simple React application built with Vite that displays a list of books fetched from an API. Each book shows its title, author, and the date it was first issued.

## Features

- Fetches book data from an API
- Displays books in a responsive grid layout
- Shows loading and error states

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Integration

The app fetches data from an API endpoint. To use your own API, update the `apiUrl` in `src/App.jsx` with your API URL. The API should return an array of objects with the following structure:

```json
[
  {
    "title": "Book Title",
    "author": "Author Name",
    "firstIssued": "YYYY-MM-DD"
  }
]
```

## Build

To build the app for production:

```
npm run build
```

## Technologies Used

- React
- Vite
- CSS

- Work through each checklist item systematically.
- Keep communication concise and focused.
- Follow development best practices.