// Similar structure to Home but with search input
import { useState } from 'react';
import axios from 'axios';

export default function Search() {
  const [query, setQuery] = useState('');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/news/search', {
        params: { q: query }
      });
      setArticles(res.data.slice(0, 12));
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // You can reuse almost same card rendering code as in Home...

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-8">Search News</h1>

      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
        <div className="flex">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for news (technology, sports, bitcoin...)"
            className="flex-grow px-6 py-4 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-4 rounded-r-xl hover:bg-blue-700 transition font-medium"
          >
            Search
          </button>
        </div>
      </form>

      {/* Show results similar to Home – copy card grid here */}
      {/* ... */}
    </div>
  );
}