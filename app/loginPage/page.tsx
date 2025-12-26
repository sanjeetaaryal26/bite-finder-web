"use client";
import Link from "next/link";
import LoginForm from "../../components/forms/loginForm";

export default function LoginPage() {
	return (
		<main className="min-h-screen w-full bg-gradient-to-b from-red-700 via-red-600 to-red-100 relative">
			<Link href="/" className="absolute top-6 left-6 inline-flex items-center gap-2 text-white">
				<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
				</svg>
			</Link>

			<div className="absolute top-6 left-16 text-white">
				<h3 className="text-xl font-semibold">Log in to your account</h3>
			</div>

			<div className="flex-1 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-yellow-300 text-6xl font-extrabold tracking-tight mb-8">Bite</h1>

					<div className="w-full px-6">
						<LoginForm />
					</div>
				</div>
			</div>
		</main>
	);
}

