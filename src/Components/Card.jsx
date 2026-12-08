
// Import the Toggle component
import Toggle from "./Toggle";

// Create the Card component and receive information and functions through props
function Card({ extension, onRemove, onToggle }) {

  return (
    // Main container for one extension card
    <div className="extension-card">

      {/* Display the extension logo, name, and description */}
      <div className="card-header">

        {/* Display the logo using its image path from the extension data */}
        <img
          src={extension.logo}
          alt={extension.name}
        />

        <div>
          {/* Display the extension name */}
          <h3>{extension.name}</h3>

          {/* Display the extension description */}
          <p>{extension.description}</p>
        </div>
      </div>

      {/* Container for the Remove button and Toggle switch */}
      <div className="card-actions">

        {/* Remove this extension when the button is clicked */}
        <button onClick={() => onRemove(extension.id)}>
          Remove
        </button>

        {/* Display the toggle and pass its active status and function */}
        <Toggle
          isActive={extension.isActive}
          onToggle={() => onToggle(extension.id)}
        />

      </div>

    </div>
  );
}

// Make the Card component available to other files
export default Card;



// Card.jsx is responsible for displaying each individual browser extension. I receive the extension information through props, including its logo, name, description, and active status. I also have a Remove button that passes the extension's ID to my remove function. Then I import my Toggle component and place it inside the card. I pass the active status and toggle function into it. This allows each card to manage its own Remove and Toggle interactions while the actual data updates are handled in App.jsx.