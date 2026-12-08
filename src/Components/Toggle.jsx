
// Import the Switch component from the react-switch package
import Switch from "react-switch";

// Create the Toggle component and receive two props
function Toggle({ isActive, onToggle }) {
  return (
    // Display the React Switch component
    <Switch
      // Determines whether the switch is on or off
      checked={isActive}

      // Runs the toggle function when the switch changes
      onChange={onToggle}

      // Set the color when the extension is active
      onColor="#f26455"

      // Set the color when the extension is inactive
      offColor="#888888"

      // Remove the default icon when the switch is on
      checkedIcon={false}

      // Remove the default icon when the switch is off
      uncheckedIcon={false}

      // Set the height of the switch
      height={24}

      // Set the width of the switch
      width={44}

      // Set the size of the round switch handle
      handleDiameter={18}
    />
  );
}

// Make the Toggle component available to other files
export default Toggle;

// Toggle.jsx is where I created my on-and-off switch. I installed a package called react-switch through npm instead of building the switch myself. I pass in two props. isActive tells the switch whether the extension is currently on or off, and onToggle tells it what function to run when someone clicks it. I also customized the colors and size to match my design. The important thing is that the switch connects back to my state in App.jsx, so when I turn an extension on or off, the data updates and React refreshes what is displayed.