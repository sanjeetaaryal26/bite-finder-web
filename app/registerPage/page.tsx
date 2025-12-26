import Link from "next/link";
import RegisterForm from "@/components/forms/registerForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-red-800 to-red-400 px-6">
      
      {/* Back Arrow */}
      <Link href="/" className="text-white text-2xl">
        ←
      </Link>

      {/* Title */}
      <h1 className="text-white text-3xl font-bold mt-6">
        Create your<br />account
      </h1>

      {/* Logo */}
      <h2 className="text-center text-yellow-400 text-5xl font-bold mt-6">
        Bite
      </h2>

      {/* Form */}
      <div className="max-w-md mx-auto">
        <RegisterForm />

        {/* Footer */}
        <p className="text-center text-white mt-6">
          Already have an account?
        </p>
        <Link
          href="/login"
          className="block text-center text-red-200 font-semibold"
        >
          Log in
        </Link>
      </div>
    </main>
  );
}
