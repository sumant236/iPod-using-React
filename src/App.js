import React from "react";
import "./App.css";
import Screen from "./components/Screen";
import Controls from "./components/Controls";

class App extends React.Component {
  // Handle the rotate event fired from the control component

  // If ok button is clicked,  open the selected component

  // If menu button is clicked, go back to the menu screen
  constructor() {
    super();
    this.state = {
      menuIndex: 1,
      menuOptions: ["coverFlow", "music", "games", "settings"],
      isMenuVisible: true, // true if main menu list is visible, false if a specific screen is open
      musicIndex: 1,
      isMusicMenuVisible: false, // true if music sub-menu is visible

      // --- State for Rotation ---
      isRotating: false, // True when mouse is down and moving for rotation
      lastAngle: 0, // Stores the last calculated angle
      accumulatedRotation: 0, // Accumulates rotation degrees
      rotationThreshold: 30, // Degrees needed to trigger a menu item change
    };
    this.wheelRef = React.createRef(); // Ref to get the wheel's position
  }

  componentDidMount() {
    // Add global mouseup listener to ensure isRotating is reset even if mouse leaves wheel
    window.addEventListener("mouseup", this.handleMouseUp);
  }

  componentWillUnmount() {
    // Clean up the global listener
    window.removeEventListener("mouseup", this.handleMouseUp);
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.menuIndex !== prevState.menuIndex) {
      console.log("Menu Index updated to: ", this.state.menuIndex);
    }
    if (this.state.isMusicMenuVisible !== prevState.isMusicMenuVisible) {
      console.log(
        "Music Menu visibility changed to: ",
        this.state.isMusicMenuVisible
      );
    }
    if (this.state.isMenuVisible !== prevState.isMenuVisible) {
      console.log(
        "Main Menu visibility changed to: ",
        this.state.isMenuVisible
      );
    }
  }

  // --- New Handlers for Circular Navigation ---
  getAngle = (e, center) => {
    const dx = e.clientX - center.x;
    const dy = e.clientY - center.y;
    return (Math.atan2(dy, dx) * 180) / Math.PI; // Angle in degrees
  };

  handleMouseDown = (e) => {
    // Only start rotating if the main menu or music menu is visible
    if (!this.state.isMenuVisible && !this.state.isMusicMenuVisible) return;

    // Get the center of the wheel
    const wheelElement = e.currentTarget; // The #wheel div
    const rect = wheelElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const initialAngle = this.getAngle(e, { x: centerX, y: centerY });

    this.setState({
      isRotating: true,
      lastAngle: initialAngle,
      accumulatedRotation: 0,
    });
  };

  handleMouseMove = (e) => {
    if (!this.state.isRotating) return;

    // Get the center of the wheel
    const wheelElement = e.currentTarget;
    const rect = wheelElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const currentAngle = this.getAngle(e, { x: centerX, y: centerY });
    let angleDiff = currentAngle - this.state.lastAngle;

    // Handle angle wrap-around (e.g., going from 170 to -170 degrees)
    if (angleDiff > 180) angleDiff -= 360;
    if (angleDiff < -180) angleDiff += 360;

    const newAccumulatedRotation = this.state.accumulatedRotation + angleDiff;

    // Check if rotation threshold is met
    if (Math.abs(newAccumulatedRotation) >= this.state.rotationThreshold) {
      const direction = newAccumulatedRotation > 0 ? "right" : "left";
      this.handleMenuClick(direction); // Use existing menu click logic

      // Reset accumulated rotation or carry over remainder
      this.setState({
        accumulatedRotation: 0, // Reset after a "tick"
      });
    }

    this.setState({
      lastAngle: currentAngle,
      accumulatedRotation: newAccumulatedRotation,
    });
  };

  handleMouseUp = () => {
    this.setState({
      isRotating: false,
      accumulatedRotation: 0, // Reset when rotation ends
    });
  };

  handleMenuClick = (selectedButton) => {
    // Prevent discrete clicks from interfering if rotating
    if (
      this.state.isRotating &&
      (selectedButton === "left" || selectedButton === "right")
    ) {
      return;
    }

    console.log(selectedButton);
    this.setState((prevState) => {
      let newMenuIndex = prevState.menuIndex;
      let newIsMenuVisible = prevState.isMenuVisible;
      let newMusicIndex = prevState.musicIndex;
      let newIsMusicMenuVisible = prevState.isMusicMenuVisible;

      if (selectedButton === "menu") {
        newIsMenuVisible = true;
        newIsMusicMenuVisible = false;
        newMenuIndex = 1;
      } else if (selectedButton === "right") {
        if (newIsMenuVisible) {
          newMenuIndex =
            prevState.menuIndex === 4 ? 1 : prevState.menuIndex + 1;
        } else if (newIsMusicMenuVisible) {
          newMusicIndex =
            prevState.musicIndex === 3 ? 1 : prevState.musicIndex + 1;
        }
      } else if (selectedButton === "left") {
        if (newIsMenuVisible) {
          newMenuIndex =
            prevState.menuIndex === 1 ? 4 : prevState.menuIndex - 1;
        } else if (newIsMusicMenuVisible) {
          newMusicIndex =
            prevState.musicIndex === 1 ? 3 : prevState.musicIndex - 1;
        }
      } else if (selectedButton === "ok") {
        if (newIsMenuVisible) {
          const selectedOption = prevState.menuOptions[prevState.menuIndex - 1];
          console.log(selectedOption);
          if (selectedOption === "music") {
            newIsMenuVisible = false;
            newIsMusicMenuVisible = true;
            newMusicIndex = 1;
          } else {
            newIsMenuVisible = false;
          }
          console.log(newIsMusicMenuVisible);
        } else if (newIsMusicMenuVisible) {
          newIsMusicMenuVisible = false;
        }
      } else if (selectedButton === "playPause") {
        console.log("Play/Pause clicked!");
      }

      return {
        menuIndex: newMenuIndex,
        isMenuVisible: newIsMenuVisible,
        musicIndex: newMusicIndex,
        isMusicMenuVisible: newIsMusicMenuVisible,
      };
    });
    console.log(this.state);
  };

  render() {
    const {
      menuIndex,
      menuOptions,
      isMenuVisible,
      isMusicMenuVisible,
      musicIndex,
    } = this.state;
    return (
      <>
        <Screen
          selectedMenu={menuOptions[menuIndex - 1]}
          isMenuVisible={isMenuVisible}
          activeItemInMenu={isMenuVisible ? menuIndex : musicIndex}
          isMusicMenuVisible={isMusicMenuVisible}
          musicIndex={musicIndex}
        />
        <Controls
          handleMenuClick={this.handleMenuClick}
          onMouseDown={this.handleMouseDown}
          onMouseMove={this.handleMouseMove}
          onMouseUp={this.handleMouseUp}
        />
      </>
    );
  }
}

export default App;
