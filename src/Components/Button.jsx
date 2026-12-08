
// Create the Button component and receive three props
function Button({ label, onClick, isActive }) {

  return (
    <button
      // Run the onClick function when the user clicks the button
      onClick={onClick}

      // Add a CSS class if this button is the selected filter
      className={isActive ? "active-filter" : ""}
    >
      {/* Display the button label */}
      {label}
    </button>
  );
}

// Make the Button component available to other files
export default Button;

// Button.jsx is a reusable component that creates my filter buttons. Instead of creating three separate button components, I created one component and passed information into it using props. The label tells the button what text to display, onClick tells it what function to run when clicked, and isActive checks which filter is currently selected. I also used a ternary operator to conditionally apply a CSS class depending on whether the button is active.