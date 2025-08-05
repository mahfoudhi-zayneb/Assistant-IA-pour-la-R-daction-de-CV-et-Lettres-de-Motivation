import React, { useState } from 'react';
import './Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, icon: 'fa-user-plus', message: 'New user registered.', read: false, time: '5 minutes ago' },
    { id: 2, icon: 'fa-headset', message: 'Support request received.', read: false, time: '10 minutes ago' },
    { id: 3, icon: 'fa-rotate', message: 'System update completed.', read: false, time: '1 hour ago' },
    { id: 4, icon: 'fa-envelope-open-text', message: 'Contact message received.', read: false, time: '2 hours ago' },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="notifications-container">
      <div className="notifications-box">
        <h2 className="notifications-title">
          <i className="fas fa-bell"></i> Notifications
          {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
        </h2>

        {notifications.length === 0 ? (
          <p className="no-notification">
            <i className="fas fa-check-circle"></i> All notifications have been processed.
          </p>
        ) : (
          <ul className="notifications-list">
            {notifications.map((note) => (
              <li key={note.id} className={`notification-item ${note.read ? 'read' : ''}`}>
                <div className="notification-message">
                  <span>
                    <i className={`fas ${note.icon} notification-icon`}></i> {note.message}
                  </span>
                  <small>{note.time}</small>
                </div>
                <div className="notification-actions">
                  {!note.read && (
                    <button className="btn-read" onClick={() => markAsRead(note.id)}>Mark as Read</button>
                  )}
                  <button className="btn-delete" onClick={() => deleteNotification(note.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Notifications;
