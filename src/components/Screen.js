import React from "react";
import "./css/screen.css";
import SideMenu from "./SideMenu";
import Coverflow from "./Coverflow";
import Games from "./Games";
import Settings from "./Settings";
import MusicMenu from "./MusicMenu";
import AllSongs from "./AllSongs";
import Artists from "./Artists";
import Albums from "./Albums";

class Screen extends React.Component {
  // Display the sidemenu, coverflow, games,Music etc here
  render() {
    const {
      selectedMenu,
      isMenuVisible,
      activeItemInMenu,
      isMusicMenuVisible,
      musicIndex,
    } = this.props;
    console.log(
      selectedMenu,
      isMenuVisible,
      activeItemInMenu,
      isMusicMenuVisible,
      musicIndex
    );
    const screenToDisplay = () => {
      if (isMenuVisible) {
        return <SideMenu activeItemInMenu={activeItemInMenu} />;
      } else if (isMusicMenuVisible) {
        return <MusicMenu activeItemInMenu={musicIndex} />;
      }

      // If not menu, then display the specific app screen
      switch (selectedMenu) {
        case "coverflow":
          return <Coverflow />;
        case "music":
          // If 'Music' is selected and we are past the MusicMenu, show sub-screens
          switch (musicIndex) {
            case 1:
              return <AllSongs />;
            case 2:
              return <Artists />;
            case 3:
              return <Albums />;
            default:
              return <MusicMenu activeItemInMenu={musicIndex} />;
          }
        case "games":
          return <Games />;
        case "settings":
          return <Settings />;
        default:
          return <SideMenu activeItemInMenu={activeItemInMenu} />;
      }
    };

    return (
      <div id="screen-container">
        <div id="screen">{screenToDisplay()}</div>
      </div>
    );
  }
}

export default Screen;
