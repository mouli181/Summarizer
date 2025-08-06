import React, { useState } from "react";
import axios from "axios";
import VideoCard from "./components/VideoCard";

function App() {
  const [query, setQuery] = useState("");
  const [videos, setVideos] = useState([]);

  const handleSearch = async () => {
    if (!query) return;

    try {
      const res = await axios.get(`http://localhost:8080/api/videos/search?query=${query}`);
      setVideos(res.data);
    } catch (error) {
      console.error("Error fetching videos:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>YouTube Video Summarizer</h1>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search topic (e.g. Java, React)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: "300px", padding: "10px" }}
        />
        <button onClick={handleSearch} style={{ padding: "10px 15px", marginLeft: "10px" }}>
          Search
        </button>
      </div>

      {videos.length > 0 ? (
        videos.map((video) => <VideoCard key={video.videoId} video={video} />)
      ) : (
        <p>No videos to show. Try searching something.</p>
      )}
    </div>
  );
}

export default App;