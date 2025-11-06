import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";


const Input = ({ value, onChange, placeholder, label, type = "text" }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => setShowPassword(!showPassword);

  return (
    <div className="flex flex-col gap-1 mb-4">
      {label && (
        <label className="text-[13px] text-slate-800 font-medium">{label}</label>
      )}

      <div className="relative">
        <input
          type={type === "password" ? (showPassword ? "text" : "password") : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-violet-500"
        />

        {type === "password" && (
          <div className="absolute right-3 top-2.5 text-gray-500 cursor-pointer">
            {showPassword ? (
              <FaRegEyeSlash size={20} onClick={toggleShowPassword} />
            ) : (
              <FaRegEye size={20} onClick={toggleShowPassword} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;
