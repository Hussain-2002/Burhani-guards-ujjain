"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const roles = ["superadmin", "admin", "captain", "member"];

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    mobile: "",
    whatsapp: "",
    itsNumber: "",
    password: "",
    role: "member",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Register Data:", formData);
    // TODO: Call Next.js API route here
  };

  return (
    
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-lg mx-auto p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg mt-12"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6">Register</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="name" className="text-white">Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
                placeholder="Enter name"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="surname" className="text-white">Surname</Label>
              <Input
                id="surname"
                name="surname"
                value={formData.surname}
                onChange={handleChange}
                className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
                placeholder="Enter surname"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="text-white">Email</Label>
            <Input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
              placeholder="Enter email"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="mobile" className="text-white">Mobile</Label>
              <Input
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
                placeholder="Enter mobile number"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="whatsapp" className="text-white">WhatsApp Number</Label>
              <Input
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
                placeholder="Enter WhatsApp number"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="itsNumber" className="text-white">ITS Number</Label>
              <Input
                id="itsNumber"
                name="itsNumber"
                value={formData.itsNumber}
                onChange={handleChange}
                className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
                placeholder="Enter ITS number"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="password" className="text-white">Password</Label>
              <Input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="text-white bg-white/5 border-white/30 placeholder:text-white/50"
                placeholder="Enter password"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="role" className="text-white">Role</Label>
            <Select
              value={formData.role}
              onValueChange={(value) => setFormData({ ...formData, role: value })}
            >
              <SelectTrigger className="bg-white/5 border-white/30 text-white">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full bg-green-700 hover:bg-green-800 mt-4">
            Register
          </Button>
        </form>
      </motion.div>
   
  );
};

export default Register;
