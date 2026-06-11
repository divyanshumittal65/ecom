"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import api from "@/services/api";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        "/auth/register",
        formData
      );

      alert("Registration successful");

      router.push("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <h1 className="text-3xl font-bold mb-6">
        Register
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <Input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <Input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <Input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        {error && (
          <p className="text-red-500">
            {error}
          </p>
        )}

        <Button
          type="submit"
          className="w-full"
        >
          Register
        </Button>
      </form>
    </div>
  );
}