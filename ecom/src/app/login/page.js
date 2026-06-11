"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import api from "@/services/api";

import { useAuth } from "@/context/AuthContext";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();

  const { login } = useAuth();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [error, setError] =
    useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const loginRes =
        await api.post(
          "/auth/login",
          formData
        );

      const token =
        loginRes.data.token;

      const profileRes =
        await api.get(
          "/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      login(
        token,
        profileRes.data
      );

      router.push("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <h1 className="text-3xl font-bold mb-6">
        Login
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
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
          Login
        </Button>
      </form>
      <p className="text-center text-sm text-gray-600">
  Don't have an account?{" "}
  <Link
    href="/register"
    className="font-medium text-blue-600 hover:underline"
  >
    Register
  </Link>
</p>
    </div>
    
  );
}