import React from "react";
import { useForm } from "react-hook-form";

// --- 1. The Child Component (Receiver of Props) ---
// This component handles the UI. It doesn't know about the form logic,
// it just uses the tools (register, error) passed down to it.
const InputGroup = ({ label, name, register, rules, error, type = "text" }) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ display: "block", marginBottom: "5px" }}>
        {label}
      </label>
      
      {/* This is the "Drilling" part:
        We apply the 'register' function passed down from the parent 
      */}
      <input 
        type={type} 
        {...register(name, rules)} 
        style={{ padding: "8px", width: "100%", maxWidth: "300px" }}
      />

      {/* Display error if passed down from parent */}
      {error && (
        <p style={{ color: "red", fontSize: "14px", marginTop: "5px", margin: "0" }}>
          {error.message}
        </p>
      )}
    </div>
  );
};

// --- 2. The Parent Component (Source of Props) ---
const Problem4 = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert(JSON.stringify(data));
  };

  // Watch the password field to compare it later
  const password = watch("password");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* --- DRILLING PROPS FOR EMAIL --- */}
        <InputGroup
          label="Email:"
          name="email"
          type="email"
          register={register}  // Passing the tool
          error={errors.email} // Passing the error state
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          }}
        />

        {/* --- DRILLING PROPS FOR PASSWORD --- */}
        <InputGroup
          label="Password:"
          name="password"
          type="password"
          register={register}
          error={errors.password}
          rules={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          }}
        />

        {/* --- DRILLING PROPS FOR CONFIRM PASSWORD --- */}
        <InputGroup
          label="Confirm Password:"
          name="confirmPassword"
          type="password"
          register={register}
          error={errors.confirmPassword}
          rules={{
            required: "Please confirm your password",
            validate: (value) => 
              value === password || "Passwords do not match",
          }}
        />

        <button 
          type="submit" 
          style={{ padding: "10px 20px", background: "blue", color: "white", border: "none", cursor: "pointer" }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Problem4;
