import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* 🔹 Intro */}
      <div>
        <h2 className="text-3xl font-bold mb-4">
          Welcome to <span className="text-blue-500">Global Vision</span>
        </h2>
        <p className="text-gray-600 mb-6">
          I am <span className="text-blue-600 font-semibold">Intazar Khan</span>, 
          blending innovation, fitness, and technology into one powerful journey. 
          Explore my work and connect with me.
        </p>

        {/* 🔹 New Feature: Quick Links */}
        <div className="space-x-4 mt-4">
          <Link href="/about" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            About Me
          </Link>
          <Link href="/services" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
            Services
          </Link>
          <Link href="/contact" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
            Contact
          </Link>
        </div>
      </div>

      {/* 🔹 Picture */}
      <div className="flex justify-center">
        <Image
          src="/khan.jpg"
          alt="Exercising"
          width={150}
          height={100}
          className="rounded-lg shadow-lg"
        />
      </div>

      {/* 🔹 Testimonials */}
      <div className="col-span-2 mt-10 bg-white shadow-md rounded-lg p-6">
        <h3 className="text-2xl font-semibold mb-4">What People Say</h3>
        <ul className="space-y-3 text-gray-700">
          <li>⭐ "A visionary with exceptional digital skills." – CEO, TechCorp</li>
          <li>⭐ "Professionalism fused with creativity." – Manager, Global Solutions</li>
          <li>⭐ "Relentless commitment to excellence." – Partner, FutureWorks</li>
        </ul>
      </div>
    </section>
  );
}
