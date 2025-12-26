"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "../ui/input";
import Button from "../ui/button";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: hook up real auth; for now navigate to dashboard
    router.push("/auth/dashboard");
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <div className="space-y-4">
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-6 py-3 rounded-full bg-gray-200 outline-none"
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-6 py-3 rounded-full bg-gray-200 outline-none"
          />
        </div>

        <Button text="Log in" />

        <div className="text-center mt-4 text-sm text-gray-200">
          <Link href="#" className="block text-gray-100/80 mb-2">
            Forget password
          </Link>

          <div className="text-gray-100/90">
            Do you have any account?
            <Link href="/registerPage" className="block text-red-100 mt-1 underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </form>
  );
}
