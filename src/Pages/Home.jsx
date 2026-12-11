import { useState } from "react";
// Import the reusable Button component.
// We use this component to create the Active, Inactive, and Show All buttons.
import Button from "../Components/Button";

// Import the reusable Card component.
// We use this component to display each browser extension.
import Card from "../Components/Card";


// Create the Home component.
// The information and functions inside the curly braces are props
// that are passed down from App.jsx.
function Home({ extensions, filter, onFilterChange, onToggle, onRemove, isDarkMode, onThemeChange, onAddExtension }) {
// Store the information entered into the Add Extension form
const [newName, setNewName] = useState("");
const [newDescription, setNewDescription] = useState("");
  const [newLogo, setNewLogo] = useState("");
  
// Add a new extension when the form is submitted
function handleSubmit(event) {
  event.preventDefault();

  // Make sure all fields have information
  if (!newName.trim() || !newDescription.trim() || !newLogo.trim()) {
    return;
  }

  onAddExtension({
    name: newName.trim(),
    description: newDescription.trim(),
    logo: newLogo.trim()
  });

  // Clear the form after adding the extension
  setNewName("");
  setNewDescription("");
  setNewLogo("");
}

  // Return the JSX that React will display on the webpage.
  return (
    <main className={isDarkMode ? "dark-mode" : "light-mode"}>

      {/* Display the main heading at the top of the page */}
      <h1>Extensions List</h1>

{/* Dark / Light Mode Button */}
<button onClick={onThemeChange}>
  {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

      {/* FILTER BUTTONS
          This section contains the three buttons that let users
          choose which extensions they want to see. */}
      <div className="filter-buttons">

        {/* ACTIVE BUTTON
            When clicked, this tells App.jsx to show active extensions.
            isActive checks whether Active is the currently selected filter. */}
        <Button
          label="Active"
          onClick={() => onFilterChange("Active")}
          isActive={filter === "Active"}
        />


        {/* INACTIVE BUTTON
            When clicked, this tells App.jsx to show inactive extensions.
            The filter value changes to "Inactive". */}
        <Button
          label="Inactive"
          onClick={() => onFilterChange("Inactive")}
          isActive={filter === "Inactive"}
        />


        {/* SHOW ALL BUTTON
            When clicked, this tells App.jsx to show all extensions,
            whether they are active or inactive. */}
        <Button
          label="Show All"
          onClick={() => onFilterChange("All")}
          isActive={filter === "All"}
        />

      </div>


      {/* EXTENSION CARDS
          This section is where all the extension cards are displayed. */}
      <div className="extensions-grid">

        {/* MAP THROUGH THE EXTENSIONS
            map() loops through the extensions array.
            For every extension in the array, React creates a Card component. */}
        {extensions.map((extension) => (

          // CARD COMPONENT
          <Card

            // Give each card a unique key using its ID.
            // React uses this key to keep track of each card.
            key={extension.id}

            // Pass the current extension's information to the Card component.
            // This includes its name, logo, description, and active status.
            extension={extension}

            // Pass the toggle function so the Card can turn an extension
            // on or off when the user clicks its switch.
            onToggle={onToggle}

            // Pass the remove function so the Card can remove an extension
            // when the user clicks the Remove button.
            onRemove={onRemove}

          />

        ))}

      </div>

    </main>
  );
}


// EXPORT THE COMPONENT
// This makes Home available to App.jsx so it can be displayed in the application.
export default Home;


// Home.jsx is where I put together the main page that the user sees. I import my Button and Card components so I can reuse them instead of writing everything in one file.
// I receive the extension data and functions from App.jsx through props. I have three filter buttons: Active, Inactive, and Show All. Each button calls the filter function when clicked.
// Then I use `map()` to go through my extensions array and create a card for every extension. I also pass the toggle and remove functions to each card so the user can interact with the extensions.