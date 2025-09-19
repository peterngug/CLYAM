import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home() {
  const [sermons, setSermons] = useState([]);  // Ensure initial state is an array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);    // Add error state

  useEffect(() => {
    axios.get('/api/sermons')
      .then(res => {
        // Ensure response is an array
        setSermons(Array.isArray(res.data) ? res.data.slice(0, 3) : []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching sermons:', err);
        setError('Failed to load sermons. Please try again later.');
        setSermons([]);  // Fallback to empty array
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-950 text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <img 
          src="https://cdn.pixabay.com/photo/2016/11/29/05/03/pray-1866373_1280.jpg" 
          alt="Hands in prayer at sunrise, symbolizing reignited faith" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 drop-shadow-lg">
            Reignite Your Zeal for God
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            Join Zeal Ministry in a journey of spiritual renewal, powerful sermons, and community fellowship. Let the fire of faith burn brightly in your heart.
          </p>
          <div className="space-x-4">
            <Link 
              to="/sermons" 
              className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition duration-300 shadow-lg"
            >
              Listen to Sermons
            </Link>
            <Link 
              to="/events" 
              className="border-2 border-red-400 hover:bg-red-400 text-red-400 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition duration-300"
            >
              View Events
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white bg-opacity-10 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-red-300">Our Mission</h2>
          <p className="text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
            At Zeal Ministry, we are passionate about reigniting love and zeal for God in the lives of believers across Kenya and beyond. Through biblically grounded teachings, vibrant worship events, and compassionate outreach, we empower individuals to live out their faith boldly. Drawing from Romans 12:11 – "Never be lacking in zeal, but keep your spiritual fervor, serving the Lord" – we invite you to join our community of transformed lives.
          </p>
          <Link to="/about" className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg font-semibold">
            Learn More About Us
          </Link>
        </div>
      </section>

      {/* Featured Sermons Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-red-200">Featured Sermons</h2>
          {loading ? (
            <p className="text-center text-xl">Loading sermons...</p>
          ) : error ? (
            <p className="text-center text-xl text-red-400">{error}</p>
          ) : sermons.length === 0 ? (
            <p className="text-center text-xl">No sermons available yet.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {sermons.map(sermon => (
                <div key={sermon._id} className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 shadow-xl hover:shadow-2xl transition duration-300 border border-red-500">
                  <h3 className="text-2xl font-semibold mb-4 text-red-100">{sermon.title}</h3>
                  <p className="text-red-200 mb-4">By {sermon.preacher} | {new Date(sermon.date).toLocaleDateString()}</p>
                  {sermon.audioUrl && (
                    <audio controls className="w-full mb-4">
                      <source src={sermon.audioUrl} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  )}
                  <p className="text-gray-200 mb-4">{sermon.description}</p>
                  <Link 
                    to={`/sermons/${sermon._id}`} 
                    className="text-red-400 hover:text-red-300 font-semibold"
                  >
                    Read Full Sermon →
                  </Link>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link to="/sermons" className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-full font-semibold">
              View All Sermons
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-red-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Ignite Your Faith?</h2>
          <p className="text-xl mb-8">Join us for upcoming events or support our mission today.</p>
          <div className="space-x-4">
            <Link to="/events" className="bg-white text-red-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100">
              Upcoming Events
            </Link>
            <Link to="/give" className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-500">
              Give Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;