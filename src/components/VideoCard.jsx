import React from "react";

const VideoCard = ({ video }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px" }}>
      <h2>{video.title}</h2>
      <p><strong>Channel:</strong> {video.channelTitle}</p>
      <p><strong>Published:</strong> {new Date(video.publishedAt).toDateString()}</p>
      <p><strong>Views:</strong> {video.views} | <strong>Likes:</strong> {video.likes}</p>
      <p><strong>Description:</strong> {video.description}</p>
      <h4>🔍 AI Summary</h4>
      <p>{video.summary}</p>
      <h4>📌 Key Topics</h4>
      <p>{video.topics}</p>
    </div>
  );
};

export default VideoCard;