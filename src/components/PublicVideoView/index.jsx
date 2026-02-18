import React from "react";

import "./PublicVideoView.css";
import "../../assets/fonts/css/icons.css";
import "../AgoraVideoCall/canvas.css";

// Demo images from src/assets/images/
const IMAGE_MAIN = require("../../assets/images/person1.jpg");
const IMAGE_PIP = require("../../assets/images/person2.jpg");

class PublicVideoView extends React.Component {
  componentDidMount() {
    const canvas = document.querySelector("#public-video-canvas");
    const btnGroup = document.querySelector(".public-video-view .ag-btn-group");
    if (canvas && btnGroup) {
      canvas.addEventListener("mousemove", this.handleCanvasMouseMove);
    }
  }

  handleCanvasMouseMove = () => {
    const btnGroup = document.querySelector(".public-video-view .ag-btn-group");
    if (!btnGroup) return;
    if (this._toolbarToggle) {
      clearTimeout(this._toolbarToggle);
    }
    btnGroup.classList.add("active");
    this._toolbarToggle = setTimeout(() => {
      btnGroup.classList.remove("active");
    }, 2000);
  };

  componentWillUnmount() {
    const canvas = document.querySelector("#public-video-canvas");
    if (canvas) {
      canvas.removeEventListener("mousemove", this.handleCanvasMouseMove);
    }
  }

  handleExit = () => {
    window.location.hash = "";
  };

  render() {
    const style = {
      display: "grid",
      gridGap: "10px",
      alignItems: "center",
      justifyItems: "center",
      gridTemplateRows: "repeat(12, auto)",
      gridTemplateColumns: "repeat(24, auto)",
    };

    return (
      <div id="public-video-canvas" style={style} className="public-video-view">
        <div className="public-video-ribbon">
          Limited functionality — demo view
        </div>
        <div className="public-video-player">
          <div className="public-video-main">
            <img src={IMAGE_MAIN} alt="Demo main" className="public-video-main-img" />
          </div>
          <div className="public-video-pip">
            <img src={IMAGE_PIP} alt="Demo PIP" className="public-video-pip-img" />
          </div>
        </div>
        <div className="ag-btn-group">
          <span
            onClick={this.handleExit}
            className="ag-btn exitBtn"
            title="Exit"
          >
            <i className="ag-icon ag-icon-leave"></i>
          </span>
          <span className="ag-btn videoControlBtn disabled" title="Disabled">
            <i className="ag-icon ag-icon-camera"></i>
            <i className="ag-icon ag-icon-camera-off"></i>
          </span>
          <span className="ag-btn audioControlBtn disabled" title="Disabled">
            <i className="ag-icon ag-icon-mic"></i>
            <i className="ag-icon ag-icon-mic-off"></i>
          </span>
          <span className="ag-btn displayModeBtn disabled" title="Disabled">
            <i className="ag-icon ag-icon-switch-display"></i>
          </span>
          <span className="ag-btn disableRemoteBtn disabled" title="Disabled">
            <i className="ag-icon ag-icon-remove-pip"></i>
          </span>
        </div>
      </div>
    );
  }
}

export default PublicVideoView;
