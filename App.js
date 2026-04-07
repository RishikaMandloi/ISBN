import React, { useState } from "react";
import "./App.css";

const SECRET_KEY = "isbn2026";

function App() {
  const [form, setForm] = useState({ isbn: "", title: "", author: "", publisher: "", date: "" });
  const [keyValue, setKeyValue] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUnlock = () => {
    if (keyValue === SECRET_KEY) {
      setIsUnlocked(true);
      setError("");
    } else {
      setError("Invalid key. Please try again.");
    }
  };

  const stopCopyPaste = (e) => {
    e.preventDefault();
  };

  const stopShortcut = (e) => {
    const key = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ["c", "v", "x", "a"].includes(key)) {
      e.preventDefault();
    }
  };

  return (
    <div
      className="container"
      onCopy={stopCopyPaste}
      onPaste={stopCopyPaste}
      onCut={stopCopyPaste}
      onContextMenu={stopCopyPaste}
      onKeyDown={stopShortcut}
    >
      {!isUnlocked ? (
        <div className="lock-screen">
          <h2>Enter App Key</h2>
          <input
            type="password"
            value={keyValue}
            onChange={(e) => setKeyValue(e.target.value)}
            placeholder="Enter app key"
          />
          <button onClick={handleUnlock}>Open App</button>
          {error && <p className="error">{error}</p>}
        </div>
      ) : (
        <>
          <h2>ISBN Data Entry System</h2>
          <div className="form-grid">
            <input name="isbn" placeholder="ISBN" value={form.isbn} onChange={handleChange} />
            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
            <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
            <input name="publisher" placeholder="Publisher" value={form.publisher} onChange={handleChange} />
            <input name="date" placeholder="Published Date" value={form.date} onChange={handleChange} />
          </div>
          <div className="buttons">
            <button>Save Record</button>
            <button>New Record</button>
            <button>First</button>
            <button>Previous</button>
            <button>Next</button>
            <button>Last</button>
            <button className="submit">Submit</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
