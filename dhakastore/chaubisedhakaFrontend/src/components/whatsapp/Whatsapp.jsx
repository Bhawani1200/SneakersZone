import React, { useState } from "react";
import whatsappIcon from "../../assets/logo/whatsapp.jpg";
import "./Whatsapp.css";

const PHONE_NUMBER = "9779810498933";
const ACCOUNT_NAME = "SneakersZone";
const CHAT_MESSAGE = "Hello! How can I help you with your shoe needs today? 👟";
const PLACEHOLDER = "Type your message...";

export default function Whatsapp() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const text = message.trim() || CHAT_MESSAGE;
    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="whatsapp-widget">
      {open && (
        <div className="whatsapp-chat-box">
          <div className="whatsapp-chat-header">
            <img src={whatsappIcon} alt="WhatsApp" className="whatsapp-avatar" />
            <div className="whatsapp-header-info">
              <span className="whatsapp-header-name">{ACCOUNT_NAME}</span>
              <span className="whatsapp-header-status">
                Typically replies instantly
              </span>
            </div>
            <button
              className="whatsapp-close-button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          </div>

          <div className="whatsapp-chat-body">
            <div className="whatsapp-bubble">{CHAT_MESSAGE}</div>
          </div>

          <div className="whatsapp-chat-footer">
            <input
              className="whatsapp-input"
              type="text"
              placeholder={PLACEHOLDER}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="whatsapp-send-button"
              onClick={handleSend}
              aria-label="Send message"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        className="whatsapp-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
      >
        {open ? (
          // Close X icon
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        ) : (
          <img
            src={whatsappIcon}
            alt="WhatsApp"
            className="whatsapp-fab-image"
          />
        )}
      </button>
    </div>
  );
}
