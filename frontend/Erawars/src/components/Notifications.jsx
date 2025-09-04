import React from 'react'
import { useState } from 'react';
function Notifications() {
  const [showDialog, setShowDialog] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState({ message: '', to: '', dateTime: '' });

  // Handle opening/closing the dialog
  const toggleDialog = () => setShowDialog(!showDialog);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMessage({ ...newMessage, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const dateTime = new Date().toLocaleString(); // Current date/time
    setMessages([...messages, { ...newMessage, dateTime }]);

    setNewMessage({ message: '', to: '', dateTime: '' }); // Clear form
    toggleDialog(); // Close the dialog after submission
  };

  return (
    <div>
      <h1 id="admnlghdng">Notifications</h1>
      <div>
        {/* Button to open dialog */}
        <button onClick={toggleDialog}>Add Message</button>

        {/* Dialog Box */}
        {showDialog && (
          <div className="dialog">
            <h2>Enter Message Details</h2>
            <form onSubmit={handleSubmit}>
              <div>
                <label>Message:</label>
                <textarea
                  name="message"
                  value={newMessage.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>To:</label>
                <input
                  type="text"
                  name="to"
                  value={newMessage.to}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit">Submit</button>
              <button type="button" onClick={toggleDialog}>Close</button>
            </form>
          </div>
        )}

        {/* Table to display messages */}
        <table>
          <thead>
            <tr>
              <th>Date and Time</th>
              <th>Message</th>
              <th>To</th>
              <th>Seen By</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((msg, index) => (
              <tr key={index}>
                <td>{msg.dateTime}</td>
                <td>{msg.message}</td>
                <td>{msg.to}</td>
                <td>Delivered by</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    
  )
}

export default Notifications


