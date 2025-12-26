import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-red-800">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-yellow-400 mb-16">
          Bite
        </h1>

        <div className="flex gap-8 justify-center">
          <Link
            href="/loginPage"
            className="bg-gray-200 px-10 py-3 rounded-full text-red-700 font-semibold"
          >
            Log in
          </Link>

          <Link
            href="/registerPage"
            className="bg-gray-200 px-10 py-3 rounded-full text-red-700 font-semibold"
          >
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
