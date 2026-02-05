import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FarmerFormPage.css";

const FarmerFormPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    contactNumber: "",
    email: "",
    aadharNumber: "",
    address: "",
    farmName: "",
    farmLocation: "",
    landArea: "",
    landOwnership: "",
    soilType: "",
    waterSource: "",
    amountNeeded: "",
    reasonForInvestment: "",
    expectedYield: "",
    repaymentPlan: "",
    currentCrops: "",
    plannedCrops: "",
    farmingType: "",
    technologyUse: "",
    challenges: "",
    additionalNotes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save form data to localStorage or API call
    localStorage.setItem("farmerProfile", JSON.stringify(formData));
    alert("Farmer Profile Submitted Successfully!");
    navigate("/secondarypage"); // Redirect to Farmer Dashboard
  };

  return (
    <div className="farmer-form-container">
      <h1>Farmer Profile Form</h1>
      <form onSubmit={handleSubmit}>
        <h2>Personal Information</h2>
        <label>Full Name:</label>
        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />

        <label>Age:</label>
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />

        <label>Gender:</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label>Contact Number:</label>
        <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} required />

        <label>Email ID:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Aadhar Number:</label>
        <input type="text" name="aadharNumber" value={formData.aadharNumber} onChange={handleChange} required />

        <label>Address:</label>
        <textarea name="address" value={formData.address} onChange={handleChange} required />

        <h2>Farm Details</h2>
        <label>Farm Name:</label>
        <input type="text" name="farmName" value={formData.farmName} onChange={handleChange} />

        <label>Farm Location (Coordinates or Manual):</label>
        <input type="text" name="farmLocation" value={formData.farmLocation} onChange={handleChange} required />

        <label>Land Area (in acres):</label>
        <input type="number" name="landArea" value={formData.landArea} onChange={handleChange} required />

        <label>Land Ownership:</label>
        <select name="landOwnership" value={formData.landOwnership} onChange={handleChange} required>
          <option value="">Select Ownership</option>
          <option value="Owned">Owned</option>
          <option value="Leased">Leased</option>
        </select>

        <label>Soil Type:</label>
        <input type="text" name="soilType" value={formData.soilType} onChange={handleChange} required />

        <label>Water Source:</label>
        <input type="text" name="waterSource" value={formData.waterSource} onChange={handleChange} required />

        <h2>Financial Assistance Required</h2>
        <label>Amount Needed (₹):</label>
        <input type="number" name="amountNeeded" value={formData.amountNeeded} onChange={handleChange} required />

        <label>Reason for Investment:</label>
        <input type="text" name="reasonForInvestment" value={formData.reasonForInvestment} onChange={handleChange} required />

        <label>Expected Yield (kg/tons):</label>
        <input type="number" name="expectedYield" value={formData.expectedYield} onChange={handleChange} required />

        <label>Repayment Plan:</label>
        <select name="repaymentPlan" value={formData.repaymentPlan} onChange={handleChange} required>
          <option value="">Select Plan</option>
          <option value="Crop-based">Crop-based</option>
          <option value="Profit-sharing">Profit-sharing</option>
          <option value="Lump sum">Lump sum</option>
          <option value="Installments">Installments</option>
        </select>

        <h2>Crops & Farming Practices</h2>
        <label>Current Crops Grown:</label>
        <input type="text" name="currentCrops" value={formData.currentCrops} onChange={handleChange} required />

        <label>Planned Crops with Investment:</label>
        <input type="text" name="plannedCrops" value={formData.plannedCrops} onChange={handleChange} required />

        <label>Farming Type:</label>
        <select name="farmingType" value={formData.farmingType} onChange={handleChange} required>
          <option value="">Select Type</option>
          <option value="Organic">Organic</option>
          <option value="Conventional">Conventional</option>
          <option value="Mixed">Mixed</option>
        </select>

        <label>Use of Technology:</label>
        <input type="text" name="technologyUse" value={formData.technologyUse} onChange={handleChange} />

        <h2>Additional Information</h2>
        <label>Challenges Faced:</label>
        <textarea name="challenges" value={formData.challenges} onChange={handleChange} />

        <label>Additional Notes for Investors:</label>
        <textarea name="additionalNotes" value={formData.additionalNotes} onChange={handleChange} />

        <button type="submit" className="submit-button">Submit Application</button>
      </form>
    </div>
  );
};

export default FarmerFormPage;