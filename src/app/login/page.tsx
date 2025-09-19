"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    itsNumber: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    // TODO: Connect API call for login with ITS Number & Password
  };

  return (
    <section className="w-full flex items-center justify-center py-16 px-4 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-md p-8 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* ITS Number */}
          <Input
            type="text"
            name="itsNumber"
            placeholder="ITS Number"
            value={formData.itsNumber}
            onChange={handleChange}
            className="bg-transparent text-white placeholder:text-gray-300 border-gray-400"
          />

          {/* Password */}
          <Input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="bg-transparent text-white placeholder:text-gray-300 border-gray-400"
          />

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-900 text-white"
          >
            Login
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
