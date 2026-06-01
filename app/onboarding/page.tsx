"use client";

import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();

  return (
    <main className="h-screen bg-[#F3F8F3] flex flex-col items-center justify-center px-6">
      <div className="text-center">
        <div className="text-5xl mb-4">🌱</div>
        <h1 className="text-2xl font-bold text-[#006B2E] mb-2">
          Selamat Datang di Eco Track
        </h1>
        <p className="text-gray-500 text-sm mb-8">
          Pantau jejak karbon harianmu dan bantu selamatkan bumi.
        </p>
        <button
          onClick={() => router.push("/")}
          className="bg-green-600 text-white px-8 py-3 rounded-2xl font-semibold hover:bg-green-700 transition"
        >
          Mulai Sekarang
        </button>
      </div>
    </main>
  );
}