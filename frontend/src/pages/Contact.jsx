const Contact = () => (
  <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
    <h1 className="text-4xl font-bold text-center mb-8 text-primary">Contact Us</h1>
    <div className="max-w-md mx-auto">
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input type="text" className="w-full p-3 border rounded-lg" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input type="email" className="w-full p-3 border rounded-lg" placeholder="your@email.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Message</label>
          <textarea className="w-full p-3 border rounded-lg h-32" placeholder="Your message"></textarea>
        </div>
        <button type="submit" className="w-full bg-accent text-primary py-3 rounded-lg font-semibold hover:bg-yellow-400">
          Send Message
        </button>
      </form>
    </div>
    <div className="mt-8 text-center">
      <p>Or email us at: info@zealministry.co.ke</p>
      <p>Phone: +254 700 123 456</p>
    </div>
  </div>
);

export default Contact;