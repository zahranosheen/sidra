import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-6">
      <h1 className="text-5xl font-bold text-blue-800 mb-4">
        Welcome to Global University
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Our mission is to provide quality education and prepare students
        for a successful future. Explore our programs and become part of
        a vibrant learning community.
      </p>

      {/* Picture */}
      <Image
        src="/univeristy1.jpg"
        alt="University Campus"
        width={600}
        height={350}
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
