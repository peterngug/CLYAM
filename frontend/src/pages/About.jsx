const About = () => (
  <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
    <h1 className="text-4xl font-bold text-center mb-8 text-primary">About Zeal Ministry</h1>
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
      <p className="text-lg mb-4">We are dedicated to reigniting love and zeal for God in the hearts of believers across Kenya and beyond. Through inspiring sermons, vibrant events, and compassionate outreach, we foster a community rooted in faith and action.</p>
    </section>
    <section>
      <h2 className="text-2xl font-semibold mb-4">Our Team</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="text-center">
          <img src="https://via.placeholder.com/150" alt="Pastor John" className="rounded-full mx-auto mb-4" />
          <h3 className="font-semibold">Pastor John Doe</h3>
          <p>Lead Pastor</p>
        </div>
        <div className="text-center">
          <img src="https://via.placeholder.com/150" alt="Sarah" className="rounded-full mx-auto mb-4" />
          <h3 className="font-semibold">Sarah Kimani</h3>
          <p>Events Coordinator</p>
        </div>
        <div className="text-center">
          <img src="https://via.placeholder.com/150" alt="David" className="rounded-full mx-auto mb-4" />
          <h3 className="font-semibold">David Ochieng</h3>
          <p>Outreach Director</p>
        </div>
      </div>
    </section>
  </div>
);

export default About;