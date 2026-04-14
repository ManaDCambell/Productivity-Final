import React from "react";

function DashboardSettings({ darkMode, setDarkMode, setBackgroundURL }) {
  return (
    <div>
      <label>
        Dark Mode:
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      </label>
      <br />
      <label>
        Dashboard Background URL:
        <input
          type="text"
          placeholder="Enter image URL"
          onBlur={(e) => setBackgroundURL(e.target.value)}
        />
      </label>
    </div>
  );
}

export default DashboardSettings;