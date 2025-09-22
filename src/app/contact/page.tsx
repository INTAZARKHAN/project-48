export default function ContactPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
      <p className="text-gray-600 mb-2">📧 Email: abbasnafees682@gmail.com</p>
      <p className="text-gray-600 mb-6">📞 Phone: +92 345 5620621</p>

      <form className="space-y-4 max-w-md">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Your message"
          className="w-full p-3 border rounded-lg"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
