import React, { useState } from "react";
import axios from "axios";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    accountType: "user", // default
    businessName: "",
    phone: "",
    address: "",
  });

  // Generic change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Example: send to backend
    console.log("Submitting form:", formData);
    try {
      const res = await axios.post(
        "http://localhost:3000/api/signup",
        formData
      );
      alert(res.data.message || "Signup successful!");
      console.log("Response:", res.data);

      // Optionally reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        accountType: "user",
        businessName: "",
        phone: "",
        address: "",
      });
    } catch (error) {
      console.log(
        "Error during signup:",
        error.response?.data || error.message
      );
      alert(error.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto container bg-gray-50">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div className="m-2">
          <label>
            Full Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border border-black"
            />
          </label>
        </div>

        {/* Email */}
        <div className="m-2">
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        {/* Password */}
        <div className="m-2">
          <label>
            Password:
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <div className="m-2">
          {/* Account Type */}
          <label>
            Account Type:
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleChange}
            >
              <option value="user">User</option>
              <option value="owner">Owner</option>
            </select>
          </label>
        </div>

        {/* Conditional Owner Fields */}
        {formData.accountType === "owner" && (
          <>
            <div>
              <label>
                Business Name:
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div>
              <label>
                Phone:
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div>
              <label>
                Business Address:
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </label>
            </div>
          </>
        )}

        <button
          type="submit"
          className="bg-gray-900 rounded-sm px-3 py-2 text-white "
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignupForm;
