// Import StrictMode to help identify potential problems in React
import { StrictMode } from 'react'

// Import createRoot to connect React to the HTML page
import { createRoot } from 'react-dom/client'

// Import the global CSS styling
import './index.css'

// Import the styling for our Extensions application
import "./App.css";

// Import the main App component
import App from './App.jsx'

// Find the root element in index.html and render the React application inside it
createRoot(document.getElementById('root')).render(
  // StrictMode helps us catch potential issues while developing
  <StrictMode>
    {/* Display the main App component */}
    <App />
  </StrictMode>,
)

// main.jsx is the starting point of my React application.
// It imports the tools React needs, loads my CSS files, and imports my main App component.
// The createRoot function tells React where to display my application in the HTML page. The App component is then rendered inside the root element.