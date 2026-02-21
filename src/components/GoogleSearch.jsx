import { useState } from "react";
import axios from "axios";

const GoogleSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      const res = await axios.get(
        `/google/search?query=${query}`
      );
      setResults(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching results");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (party) => {
    try {
      await axios.post("/saved-places", {
        name: party.name,
        address: party.formatted_address,
        rating: party.rating,
        placeId: party.place_id,
      });

      alert("✅ Party saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Error saving party");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          🔎 Search Distributors
        </h2>
        <p className="text-gray-500 mt-1">
          Find distributors directly from Google and save them into your CRM.
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="e.g. Panel meter distributor in Delhi"
          className="flex-1 border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none px-4 py-2 rounded-xl transition"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow-sm transition"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center text-gray-500 mt-10">
          Fetching results...
        </div>
      )}

      {/* Results */}
      <div className="grid md:grid-cols-2 gap-6">
        {results.map((party, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {party.name}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {party.formatted_address}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-yellow-500 font-medium">
                ⭐ {party.rating || "N/A"}
              </span>

              <button
                onClick={() => handleSave(party)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-lg text-sm transition"
              >
                Save
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {!loading && results.length === 0 && (
        <div className="text-center text-gray-400 mt-16">
          No results yet. Try searching something above 👆
        </div>
      )}
    </div>
  );
};

export default GoogleSearch;
