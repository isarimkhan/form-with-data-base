"use client";
import { useState, useEffect } from "react";
import { db } from "../../lib/firebaseConfig";
import { collection, addDoc, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export default function Dform() {
  const initialFormData = {
    formId: "",
    FullName: "",
    FatherName: "",
    Gender: "",
    Email: "",
    MobileNumber: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(false);

  // 🔹 Get next available ID from "form/counter"
  const getNextId = async () => {
    const counterRef = doc(db, "form", "counter"); // counter doc inside form
    const counterSnap = await getDoc(counterRef);

    let newId = 1000;
    if (counterSnap.exists()) {
      newId = counterSnap.data().lastId + 1;
      await updateDoc(counterRef, { lastId: newId });
    } else {
      await setDoc(counterRef, { lastId: newId });
    }

    return newId;
  };

  useEffect(() => {
    const fetchNextId = async () => {
      const counterRef = doc(db, "form", "counter");
      const counterSnap = await getDoc(counterRef);

      let nextId = 1000;
      if (counterSnap.exists()) {
        nextId = counterSnap.data().lastId + 1;
      }
      setFormData((prev) => ({ ...prev, formId: nextId }));
    };

    fetchNextId();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newId = await getNextId();

      await addDoc(collection(db, "form"), {
        formId: newId,
        ...formData,
        createdAt: new Date(),
      });

      setPopup(true);
      setFormData({ ...initialFormData, formId: newId + 1 });
    } catch (error) {
      console.error("Error saving data: ", error);
      alert("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "FullName", type: "text", placeholder: "Full Name" },
    { name: "FatherName", type: "text", placeholder: "Father's Name" },
    { name: "Email", type: "email", placeholder: "Email" },
    { name: "MobileNumber", type: "text", placeholder: "Mobile Number" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-xl w-full bg-white rounded-xl shadow-md p-8">
        <h2 className="text-3xl font-semibold text-center mb-6">Register</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 🔹 Show ID */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Your ID</label>
            <input
              type="text"
              name="formId"
              value={formData.formId}
              readOnly
              className="w-full py-2 px-3 border border-gray-300 bg-gray-50 text-black font-bold rounded-lg"
            />
          </div>

          {/* Other Inputs */}
          {fields.map((f) => (
            <input
              key={f.name}
              type={f.type}
              name={f.name}
              value={formData[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              required
              className="w-full py-2 border-b border-gray-300 focus:border-cyan-500 focus:outline-none placeholder-gray-500"
            />
          ))}

          {/* Gender */}
          <select
            name="Gender"
            value={formData.Gender}
            onChange={handleChange}
            required
            className="w-full py-2 border-b border-gray-300 focus:border-cyan-500 bg-transparent"
          >
            <option value="" disabled>
              Select Gender
            </option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 rounded-lg"
          >
            {loading ? "Submitting..." : "Register"}
          </button>
        </form>
      </div>

      {/* ✅ Success Popup */}
      {popup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full text-center">
            <h3 className="text-md font-semibold text-green-600 mb-4">
              ✅ Data saved successfully!
            </h3>
            <p className="text-gray-600 mb-3">
              Your ID: <span className="font-bold">{formData.formId - 1}</span>
            </p>
            <button
              onClick={() => setPopup(false)}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
