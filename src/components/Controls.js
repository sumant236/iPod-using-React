import "./css/controls.css";
import leftArrow from "./images/left-arrow.png";
import rightArrow from "./images/right-arrow.png";
import playPauseButton from "./images/play-pause.png";

// introduce your own eventhandler for eac button Here.
function Controls({ handleMenuClick, onMouseDown, onMouseMove, onMouseUp }) {
  return (
    <section id="controls">
      <div
        id="wheel"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <span
          id="menu-button"
          className="buttons"
          style={{ top: 20 }}
          onClick={() => handleMenuClick("menu")}
        >
          Menu
        </span>
        <img
          className="buttons"
          draggable="false"
          src={leftArrow}
          alt="left"
          style={{ left: 13, width: 30 }}
          onClick={() => handleMenuClick("left")}
        ></img>
        <img
          className="buttons"
          draggable="false"
          src={rightArrow}
          alt="right"
          style={{ right: 13, width: 30 }}
          onClick={() => handleMenuClick("right")}
        ></img>
        <img
          className="buttons"
          draggable="false"
          src={playPauseButton}
          alt="bottom"
          style={{ bottom: 13, width: 30, height: 37 }}
          onClick={() => handleMenuClick("playPause")}
        ></img>
        <div id="ok-button" onClick={() => handleMenuClick("ok")}>
          <b>OK</b>
        </div>
      </div>
    </section>
  );
}

export default Controls;
