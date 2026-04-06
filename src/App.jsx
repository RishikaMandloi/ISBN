import React, { useEffect, useState } from "react";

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
  appliedDate: ""
};

function App() {
  const [records, setRecords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    const savedRecords = window.localStorage.getItem("entries_records");
    const savedIndex = window.localStorage.getItem("entries_current_index");
    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
      setCurrentIndex(savedIndex ? Math.min(Number(savedIndex), JSON.parse(savedRecords).length) : JSON.parse(savedRecords).length);
      if (savedIndex === null || Number(savedIndex) >= JSON.parse(savedRecords).length) {
        setForm(initialForm);
      } else {
        setForm(JSON.parse(savedRecords)[Number(savedIndex)]);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("entries_records", JSON.stringify(records));
    window.localStorage.setItem("entries_current_index", String(currentIndex));
  }, [records, currentIndex]);

  const serialNumber = currentIndex < records.length ? currentIndex + 1 : records.length + 1;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveRecord = () => {
    if (currentIndex < records.length) {
      const updatedRecords = [...records];
      updatedRecords[currentIndex] = form;
      setRecords(updatedRecords);
    } else {
      setRecords([...records, form]);
      setCurrentIndex(records.length);
    }
  };

  const submitRecord = () => {
    const updatedRecords = [...records];
    if (currentIndex < records.length) {
      updatedRecords[currentIndex] = form;
    } else {
      updatedRecords.push(form);
    }
    setRecords(updatedRecords);
    setCurrentIndex(updatedRecords.length);
    setForm(initialForm);
  };

  const loadRecord = (index) => {
    if (index < 0 || index >= records.length) return;
    setCurrentIndex(index);
    setForm(records[index]);
  };

  const newRecord = () => {
    setCurrentIndex(records.length);
    setForm(initialForm);
  };

  return (
    <div className="container">
      <div className="form-columns">
        <div className="column">
          <div className="field sr-field">
            <label>Sr No:</label>
            <span className="serial-number">{serialNumber}</span>
          </div>
          <div className="field">
            <label>Address:</label>
            <input name="address" value={form.address} onChange={handleChange} />
          </div>
          <div className="field">
            <label>State:</label>
            <input name="state" value={form.state} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Marital Status:</label>
            <input name="maritalStatus" value={form.maritalStatus} onChange={handleChange} />
          </div>
        </div>

        <div className="column">
          <div className="field">
            <label>Name:</label>
            <input name="name" value={form.name} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Village:</label>
            <input name="village" value={form.village} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Pincode:</label>
            <input name="pincode" value={form.pincode} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Gender:</label>
            <input name="gender" value={form.gender} onChange={handleChange} />
          </div>
        </div>

        <div className="column">
          <div className="field">
            <label>Id:</label>
            <input name="id" value={form.id} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Tehsil:</label>
            <input name="tehsil" value={form.tehsil} onChange={handleChange} />
          </div>
          <div className="field">
            <label>DOB:</label>
            <input name="dob" value={form.dob} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Education:</label>
            <input name="education" value={form.education} onChange={handleChange} />
          </div>
        </div>

        <div className="column">
          <div className="field">
            <label>Working:</label>
            <input name="working" value={form.working} onChange={handleChange} />
          </div>
          <div className="field">
            <label>District:</label>
            <input name="district" value={form.district} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Age:</label>
            <input name="age" value={form.age} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Applied Date:</label>
            <input name="appliedDate" value={form.appliedDate} onChange={handleChange} />
          </div>
        </div>
      </div>

      <div className="buttons">
        <button type="button" onClick={saveRecord}>Save Record</button>
        <button type="button" onClick={newRecord}>New Record</button>
        <button type="button" onClick={() => loadRecord(0)}>First Record</button>
        <button type="button" onClick={() => loadRecord(currentIndex - 1)}>Previous Record</button>
        <button type="button" onClick={() => loadRecord(currentIndex + 1)}>Next Record</button>
        <button type="button" onClick={() => loadRecord(records.length - 1)}>Last Record</button>
        <button type="button" className="submit" onClick={submitRecord}>Submit</button>
      </div>

      <div className="status-row">
        <p>Total records: {records.length}</p>
      </div>
    </div>
  );
}

export default App;
