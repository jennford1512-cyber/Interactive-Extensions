
// Import useState to store and update information in React
import { useState } from "react";

// Import React Router to manage which page is displayed
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import the extension data from data.js
import data from "./data";

// Import the Home page component
import Home from "./Pages/Home";

// Main App component
function App() {

  // Store all extension data in state
  const [extensions, setExtensions] = useState(data);

  // Store which filter the user has selected
  const [filter, setFilter] = useState("All");

// Store whether the website is using dark or light mode
const [isDarkMode, setIsDarkMode] = useState(true);

  // Update the selected filter when the user clicks a filter button
  function handleFilterChange(selectedFilter) {
    setFilter(selectedFilter);
  }

// Switch between dark mode and light mode
function handleThemeChange() {
  setIsDarkMode(currentMode => !currentMode);
}

  // Filter extensions based on their active or inactive status
  function filterExtensions() {

    // If Active is selected, return only active extensions
    if (filter === "Active") {
      return extensions.filter(extension => extension.isActive);
    }

    // If Inactive is selected, return only inactive extensions
    if (filter === "Inactive") {
      return extensions.filter(extension => !extension.isActive);
    }

    // If All is selected, return every extension
    return extensions;
  }

  // Turn an extension on or off using its ID
  function handleToggle(id) {
    setExtensions(currentExtensions =>
      currentExtensions.map(extension =>
        // Find the extension with the matching ID
        extension.id === id

          // Create a copy and reverse its active status
          ? { ...extension, isActive: !extension.isActive }

          // Keep all other extensions unchanged
          : extension
      )
    );
  }

  // Remove an extension from the list using its ID
  function handleRemove(id) {
    setExtensions(currentExtensions =>
      // Keep every extension except the one being removed
      currentExtensions.filter(extension => extension.id !== id)
    );
  }

  // Display the application
  return (
    // Set up React Router for the application
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>

        {/* Display the Home page when the user visits the main URL */}
        <Route
          path="/"
          element={
            <Home
              // Pass the filtered extensions to the Home page
              extensions={filterExtensions()}

              // Pass the selected filter
              filter={filter}

               // Pass the current theme to Home
isDarkMode={isDarkMode}

// Pass the function that switches themes
onThemeChange={handleThemeChange}

              // Pass the functions that manage the extensions
              onFilterChange={handleFilterChange}
              onToggle={handleToggle}
              onRemove={handleRemove}
             
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

// Make the App component available to other files
export default App;

// App.jsx is basically the main control center of my application. This is where I manage my extension data and useState to keep track of the extensions and which filter the user selects. I created separate functions for filtering, toggling, and removing extensions. When someone clicks a toggle, I use map to find that extension by its ID and change its active status. When someone clicks Remove, I use filter to remove that extension from the array. I also use React Router because the assignment requires it, even though I only have one page. Finally, I pass my data and functions down to Home.jsx using props so the other components can use them.


// One of my bonus features is Dark Mode and Light Mode. I wanted to give users the option to change the appearance of the website based on their preference.
// I used the useState hook to keep track of which theme is currently selected. I created a state variable called isDarkMode, which starts as true, so the website opens in Dark Mode.
// I also created a function called handleThemeChange. When the user clicks the theme button, the function updates the state and switches between Dark Mode and Light Mode.
// I used a ternary operator to change the button's text depending on which theme is active. I also used conditional CSS classes to apply the correct styling.
