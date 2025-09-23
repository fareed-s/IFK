import React, { useState } from "react";

const BecomeVolunteerForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    contact: "",
    cnic: "",
    gender: "", // 'male' | 'female' | 'other'
    file: null,
    note: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    // Name
    if (!formData.name) newErrors.name = "Name is required";

    // Email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    // Subject
    if (!formData.subject) newErrors.subject = "Subject is required";

    // Contact No (allow +, spaces, dashes; require 10–14 digits overall)
    if (!formData.contact) {
      newErrors.contact = "Contact number is required";
    } else {
      const digits = formData.contact.replace(/\D/g, "").length;
      if (digits < 10 || digits > 14) {
        newErrors.contact = "Enter a valid contact number";
      }
    }

    // CNIC (accept 12345-1234567-1 or 13 digits)
    if (!formData.cnic) {
      newErrors.cnic = "CNIC is required";
    } else {
      const cnicOk =
        /^\d{5}-\d{7}-\d{1}$/.test(formData.cnic) ||
        /^\d{13}$/.test(formData.cnic);
      if (!cnicOk) newErrors.cnic = "Enter a valid CNIC (e.g., 12345-1234567-1)";
    }

    // Gender
    if (!formData.gender) newErrors.gender = "Gender is required";

    // Description: minimum 10 words
    const wordCount = formData.note.trim().split(/\s+/).filter(Boolean).length;
    if (!formData.note) {
      newErrors.note = "Description is required";
    } else if (wordCount < 10) {
      newErrors.note = "Description must be at least 10 words";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setSuccessMessage("Form submitted successfully!");
      setErrorMessage("");
      // yahan API call / FormData upload kar sakte ho
      // const payload = new FormData();
      // Object.entries(formData).forEach(([k, v]) => payload.append(k, v));
      // await fetch('/api/volunteer', { method: 'POST', body: payload });
    } else {
      setErrorMessage("Please fix the errors in the form.");
      setSuccessMessage("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="contact-validation-active"
      id="contact-form-main"
      noValidate
    >
      <div className="row">
        {/* Full Name */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
          <input
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            name="name"
            id="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>

        {/* Email */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            name="email"
            id="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>

        {/* Subject */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
          <input
            type="text"
            className={`form-control ${errors.subject ? "is-invalid" : ""}`}
            name="subject"
            id="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          {errors.subject && (
            <small className="text-danger">{errors.subject}</small>
          )}
        </div>

        {/* Contact No */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
          <input
            type="tel"
            className={`form-control ${errors.contact ? "is-invalid" : ""}`}
            name="contact"
            id="contact"
            placeholder="Contact No (e.g., 03XXXXXXXXX or +92XXXXXXXXXX)"
            value={formData.contact}
            onChange={handleChange}
          />
          {errors.contact && (
            <small className="text-danger">{errors.contact}</small>
          )}
        </div>

        {/* CNIC */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
          <input
            type="text"
            className={`form-control ${errors.cnic ? "is-invalid" : ""}`}
            name="cnic"
            id="cnic"
            placeholder="CNIC (e.g., 12345-1234567-1)"
            value={formData.cnic}
            onChange={handleChange}
          />
          {errors.cnic && <small className="text-danger">{errors.cnic}</small>}
        </div>

        {/* Gender */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
          <select
            className={`form-control ${errors.gender ? "is-invalid" : ""}`}
            name="gender"
            id="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && (
            <small className="text-danger">{errors.gender}</small>
          )}
        </div>

        {/* File Upload */}
        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group form-group-in">
          <label htmlFor="file">Upload Your CV</label>
          <input
            id="file"
            type="file"
            className="form-control"
            name="file"
            onChange={handleChange}
          />
          <i className="ti-cloud-up"></i>
        </div>

        {/* Description / Note */}
        <div className="col-lg-12 col-12 form-group">
          <textarea
            className={`form-control ${errors.note ? "is-invalid" : ""}`}
            name="note"
            id="note"
            placeholder="Case Description (minimum 10 words)..."
            value={formData.note}
            onChange={handleChange}
            rows={5}
          />
          {errors.note && <small className="text-danger">{errors.note}</small>}
        </div>

        {/* Submit */}
        <div className="submit-area col-lg-12 col-12">
          <button type="submit" className="theme-btn submit-btn">
            Send Message
          </button>
          {successMessage && (
            <div className="text-success mt-3">{successMessage}</div>
          )}
          {errorMessage && (
            <div className="text-danger mt-3">{errorMessage}</div>
          )}
        </div>
      </div>
    </form>
  );
};

export default BecomeVolunteerForm;
