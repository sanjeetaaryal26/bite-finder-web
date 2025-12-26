"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validators/auth";
import { z } from "zod";

import Input from "../ui/input";
import Button from "../ui/button";

// 🔑 Infer type from Zod schema
type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => {
    console.log("Register Data:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 mt-10"
    >
      <Input
        placeholder="Username"
        register={register("username")}
        error={errors.username?.message}
      />

      <Input
        placeholder="Email"
        register={register("email")}
        error={errors.email?.message}
      />

      <Input
        placeholder="Password"
        type="password"
        register={register("password")}
        error={errors.password?.message}
      />

      <Input
        placeholder="Phone"
        register={register("phone")}
        error={errors.phone?.message}
      />

      <Button text="Sign Up" />
    </form>
  );
}
