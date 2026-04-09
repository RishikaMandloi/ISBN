import React, { useEffect, useMemo, useState } from "react";

const ADMIN_KEY = "isbn2026";

const STATE_OPTIONS = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
];

const initialForm = {
  name: "",
  id: "",
  working: "",
  address: "",
  village: "",
  tehsil: "",
  district: "",
  state: "",
  pincode: "",
  dob: "",
  age: "",
  maritalStatus: "",
  gender: "",
  education: "",
  appliedDate: "",
};

const layoutColumns = [
  [
    { name: "serial", label: "Sr No:", type: "readonly" },
    { name: "address", label: "Address:", type: "text" },
    { name: "state", label: "State:", type: "select", options: STATE_OPTIONS },
    {
      name: "maritalStatus",
      label: "Marital Status:",
      type: "select",
      options: ["Single", "Married", "Divorced", "Widowed"],
    },
  ],
  [
    { name: "name", label: "Name:", type: "text" },
    { name: "village", label: "Village:", type: "text" },
    { name: "pincode", label: "Pincode:", type: "number", maxLength: 6 },
    {
      name: "gender",
      label: "Gender:",
      type: "select",
      options: ["Male", "Female", "Other"],
    },
  ],
  [
    { name: "id", label: "Id:", type: "text" },
    { name: "tehsil", label: "Tehsil:", type: "text" },
    { name: "dob", label: "DOB:", type: "dateText", maxLength: 10 },
    { name: "education", label: "Education:", type: "text" },
  ],
  [
    { name: "working", label: "Working:", type: "text" },
    { name: "district", label: "District:", type: "text" },
    { name: "age", label: "Age:", type: "number", maxLength: 3 },
    { name: "appliedDate", label: "Applied Date:", type: "dateText", maxLength: 10 },
  ],
];

function sanitizeValue(type, value, maxLength) {
  let nextValue = value;

  if (type === "number") {
    nextValue = value.replace(/\D/g, "");
  }

  if (type === "dateText") {
    nextValue = value.replace(/[^\d/-]/g, "").slice(0, maxLength ?? 10);
  }

  if (maxLength && type !== "dateText") {
    nextValue = nextValue.slice(0, maxLength);
  }

  return nextValue;
}

function isValidDateText(value) {
  const trimmedValue = value.trim();
  const match = trimmedValue.match(/^(\d{1,2})([/-])(\d{1,2})\2(\d{4})$/);

  if (!match) {
    return false;
  }

  const day = Number(match[1]);
  const month = Number(match[3]);
  const year = Number(match[4]);

  if (month < 1 || month > 12 || day < 1) {
    return false;
  }

  const maxDay = new Date(year, month, 0).getDate();
  return day <= maxDay;
}

function isFormComplete(form) {
  return Object.values(form).every((value) => String(value).trim() !== "");
}

function getMissingFields(form) {
  return Object.entries(form)
    .filter(([, value]) => String(value).trim() === "")
    .map(([key]) => key);
}

function normalizeEntry(entry) {
  return {
    _id: entry._id,
    name: entry.name ?? "",
    id: entry.id ?? "",
    working: entry.working ?? "",
    address: entry.address ?? "",
    village: entry.village ?? "",
    tehsil: entry.tehsil ?? "",
    district: entry.district ?? "",
    state: entry.state ?? "",
    pincode: entry.pincode ?? "",
    dob: entry.dob ?? "",
    age: entry.age ?? "",
    maritalStatus: entry.maritalStatus ?? "",
    gender: entry.gender ?? "",
    education: entry.education ?? "",
    appliedDate: entry.appliedDate ?? "",
  };
}

function formFromEntry(entry) {
  return {
    name: entry.name ?? "",
    id: entry.id ?? "",
    working: entry.working ?? "",
    address: entry.address ?? "",
    village: entry.village ?? "",
    tehsil: entry.tehsil ?? "",
    district: entry.district ?? "",
    state: entry.state ?? "",
    pincode: entry.pincode ?? "",
    dob: entry.dob ?? "",
    age: entry.age ?? "",
    maritalStatus: entry.maritalStatus ?? "",
    gender: entry.gender ?? "",
    education: entry.education ?? "",
    appliedDate: entry.appliedDate ?? "",
  };
}

function App() {
  const [records, setRecords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [keyInput, setKeyInput] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [message, setMessage] = useState("Enter admin key to continue.");

  useEffect(() => {
    const loadEntries = async () => {
      try {
        const response = await fetch("/api/entries");
        if (!response.ok) {
          throw new Error("Failed to load entries");
        }

        const data = await response.json();
        const normalized = data.map(normalizeEntry);
        setRecords(normalized);

        if (normalized.length > 0) {
          setCurrentIndex(0);
          setForm(formFromEntry(normalized[0]));
        }
      } catch (error) {
        setMessage("Backend not connected. Please start server and check MongoDB URI.");
      }
    };

    loadEntries();
  }, []);

  const serialNumber = useMemo(
    () => (currentIndex < records.length ? currentIndex + 1 : records.length + 1),
    [currentIndex, records.length]
  );

  const handleUnlock = () => {
    if (keyInput.trim() !== ADMIN_KEY) {
      setMessage("Invalid key.");
      setKeyInput("");
      return;
    }

    setIsUnlocked(true);
    setKeyInput("");
    setMessage("App unlocked.");
  };

  const handleChange = (name, value, type, maxLength) => {
    const nextValue = sanitizeValue(type, value, maxLength);
    setForm((current) => ({ ...current, [name]: nextValue }));
    setMessage("");
  };

  const validateForm = () => {
    const missingFields = getMissingFields(form);

    if (missingFields.length > 0) {
      return `Missing fields: ${missingFields.join(", ")}`;
    }

    if (!isValidDateText(form.dob) || !isValidDateText(form.appliedDate)) {
      return "Date fields must be in DD/MM/YYYY or DD-MM-YYYY format.";
    }

    if (form.pincode.length !== 6) {
      return "Pincode must be 6 digits.";
    }

    if (!/^\d+$/.test(form.age)) {
      return "Age must contain numbers only.";
    }

    return "";
  };

  const moveToNextBlankRecord = (nextRecords, statusMessage) => {
    setRecords(nextRecords);
    setCurrentIndex(nextRecords.length);
    setForm(initialForm);
    setMessage(statusMessage);
  };

  const saveCurrentRecord = async (submitMode = false) => {
    const validationMessage = validateForm();
    if (validationMessage) {
      setMessage(validationMessage);
      return;
    }

    try {
      const existingRecord = currentIndex < records.length ? records[currentIndex] : null;
      const method = existingRecord?._id ? "PUT" : "POST";
      const endpoint = existingRecord?._id
        ? `/api/entries/${existingRecord._id}`
        : "/api/entries";
      console.log("Saving form payload:", form);

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Save failed");
      }

      const savedEntry = normalizeEntry(await response.json());

      if (existingRecord?._id) {
        const updatedRecords = [...records];
        updatedRecords[currentIndex] = savedEntry;
        moveToNextBlankRecord(
          updatedRecords,
          submitMode ? "Record submitted. New blank record ready." : "Record saved. New blank record ready."
        );
        return;
      }

      const updatedRecords = [...records, savedEntry];
      moveToNextBlankRecord(
        updatedRecords,
        submitMode ? "Record submitted. New blank record ready." : "Record saved. New blank record ready."
      );
    } catch (error) {
      setMessage(error.message || "Could not save to MongoDB.");
    }
  };

  const loadRecord = (index) => {
    if (index < 0 || index >= records.length) {
      return;
    }

    setCurrentIndex(index);
    setForm(formFromEntry(records[index]));
    setMessage(`Record ${index + 1} loaded.`);
  };

  const newRecord = () => {
    setCurrentIndex(records.length);
    setForm(initialForm);
    setMessage("New blank record ready.");
  };

  const blockClipboard = (event) => {
    event.preventDefault();
  };

  const renderField = (field) => {
    if (field.type === "readonly") {
      return <span className="serial-number">{serialNumber}</span>;
    }

    if (field.type === "select") {
      return (
        <select
          className="field-input"
          value={form[field.name]}
          onChange={(event) => handleChange(field.name, event.target.value, field.type, field.maxLength)}
          onCopy={blockClipboard}
          onPaste={blockClipboard}
          onCut={blockClipboard}
        >
          <option value="">Select</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        className="field-input"
        type="text"
        value={form[field.name]}
        onChange={(event) => handleChange(field.name, event.target.value, field.type, field.maxLength)}
        onCopy={blockClipboard}
        onPaste={blockClipboard}
        onCut={blockClipboard}
        autoComplete="off"
      />
    );
  };

  if (!isUnlocked) {
    return (
      <div className="lock-page">
        <div className="lock-box">
          <h1>Admin Key</h1>
          <input
            className="lock-input"
            type="password"
            value={keyInput}
            onChange={(event) => setKeyInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleUnlock();
              }
            }}
          />
          <button className="blue-btn" type="button" onClick={handleUnlock}>
            Open App
          </button>
          <p className="message-text">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-page">
      <div className="form-columns">
        {layoutColumns.map((column, columnIndex) => (
          <div className="column" key={`column-${columnIndex}`}>
            {column.map((field) => (
              <label className="field-row" key={field.name}>
                <span className="field-label">{field.label}</span>
                {renderField(field)}
              </label>
            ))}
          </div>
        ))}
      </div>
      <div className="button-row">
        <button className="blue-btn" type="button" onClick={() => saveCurrentRecord(false)}>
          Save Record
        </button>
        <button className="blue-btn" type="button" onClick={newRecord}>
          New Record
        </button>
        <button className="blue-btn" type="button" onClick={() => loadRecord(0)}>
          First Record
        </button>
        <button className="blue-btn" type="button" onClick={() => loadRecord(currentIndex - 1)}>
          Previous Record
        </button>
        <button className="blue-btn" type="button" onClick={() => loadRecord(currentIndex + 1)}>
          Next Record
        </button>
        <button className="blue-btn" type="button" onClick={() => loadRecord(records.length - 1)}>
          Last Record
        </button>
        <button className="submit-btn" type="button" onClick={() => saveCurrentRecord(true)}>
          Submit
        </button>
      </div>
      <p className="message-text">{message}</p>
    </div>
  );
}

export default App;
