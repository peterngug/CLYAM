import { useState, useEffect } from 'react';
import axios from 'axios';

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/sermons')
      .then(res => {
        setSermons(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching sermons:', err);
        setError('Failed to load sermons.');
        setSermons([]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-8 text-crimson-900">Sermons</h1>
      {loading ? (
        <p className="text-center text-xl">Loading sermons...</p>
      ) : error ? (
        <p className="text-center text-xl text-red-600">{error}</p>
      ) : sermons.length === 0 ? (
        <p className="text-center text-xl">No sermons available yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {sermons.map(sermon => (
            <div key={sermon._id} className="bg-white p-6 rounded-lg shadow-md border border-crimson-500">
              <h3 className="text-xl font-semibold mb-2 text-crimson-900">{sermon.title}</h3>
              <p className="text-gray-600 mb-4">By {sermon.preacher} | {new Date(sermon.date).toLocaleDateString()}</p>
              {sermon.audioUrl && (
                <audio controls className="w-full mb-4">
                  <source src={sermon.audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              )}
              <p>{sermon.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sermons;