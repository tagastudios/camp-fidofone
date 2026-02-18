import React from "react";
import * as Cookies from "js-cookie";

import "./meeting.css";
import AgoraVideoCall from "../../components/AgoraVideoCall";
import PublicVideoView from "../../components/PublicVideoView";
import { AGORA_APP_ID } from "../../agora.config";

class Meeting extends React.Component {
  constructor(props) {
    super(props);
    const videoProfileRaw = Cookies.get("videoProfile") || "480p_4";
    this.videoProfile = videoProfileRaw.split(",")[0] || "480p_4";
    this.channel = Cookies.get("channel") || "test";
    this.transcode = Cookies.get("transcode") || "interop";
    this.attendeeMode = Cookies.get("attendeeMode") || "video";
    this.baseMode = Cookies.get("baseMode") || "avc";
    this.appId = AGORA_APP_ID;
    if (this.channel !== "test" && !this.appId) {
      alert("Get App ID first!");
    }
    this.uid = undefined;
  }

  render() {
    return (
      <div className="wrapper meeting">
        <div className="ag-header">
          <div className="ag-header-lead">
            <span className="login-title">
              FidoFone<sup>&#174;</sup>
            </span>
          </div>
          <img
            className="header-logo"
            src={require("../../assets/images/ag-logo.png")}
            alt=""
          />
          <div className="ag-header-msg">
            Room:&nbsp;<span id="room-name">{this.channel}</span>
          </div>
        </div>
        <div className="ag-main">
          <div className="ag-container">
            {this.channel === "test" ? (
              <PublicVideoView />
            ) : (
              <AgoraVideoCall
                videoProfile={this.videoProfile}
                channel={this.channel}
                transcode={this.transcode}
                attendeeMode={this.attendeeMode}
                baseMode={this.baseMode}
                appId={this.appId}
                uid={this.uid}
              />
            )}
          </div>
        </div>
        <div className="ag-footer">
          <a
            className="ag-href"
            href="https://www.campcanineflorida.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span>Powered by Camp Canine</span>
          </a>
          <div>
            <span>Having issues? Contact </span>
            <a href="mailto:helpdesk@campcanineflorida.com">
              <span className="ag-contact">Helpdesk@CampCanineFlorida.com</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default Meeting;
