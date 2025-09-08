import React, { useEffect, useState, useRef } from "react";
import "../../styles/reel.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Saved = () => {
  const [videos, setVideos] = useState([]);
  const videoRefs = useRef([]);

  // Fetch saved videos
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/food/save", { withCredentials: true })
      .then((response) => {
        const savedFoods = response.data.savedFoods.map((item) => ({
          _id: item.food._id,
          video: item.food.video,
          description: item.food.description,
          likeCount: item.food.likeCount,
          saveCount: item.food.saveCount,
          commentsCount: item.food.commentsCount ?? 0,
          foodPartner: item.food.foodPartner,
          isLiked: item.food.isLiked ?? false, // backend should send this
          isSaved: true, // because this page is only saved videos
        }));
        setVideos(savedFoods);
      })
      .catch((err) => console.error(err));
  }, []);

  // Intersection Observer for autoplay / pause
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.7 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [videos]);

  // ---------- Handlers ----------

  // Toggle Like
  const toggleLike = async (videoId) => {
    setVideos((prev) =>
      prev.map((v) =>
        v._id === videoId
          ? {
              ...v,
              isLiked: !v.isLiked,
              likeCount: v.isLiked ? v.likeCount - 1 : v.likeCount + 1,
            }
          : v
      )
    );

    try {
      await axios.post(
        "http://localhost:4000/api/food/like",
        { foodId: videoId },
        { withCredentials: true }
      );
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle Save (unsave + remove from UI)
  const toggleSave = async (videoId) => {
    setVideos((prev) => prev.filter((v) => v._id !== videoId)); // remove from list instantly

    try {
      await axios.post(
        "http://localhost:4000/api/food/save",
        { foodId: videoId },
        { withCredentials: true }
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="reel-list">
      {videos.length > 0 ? (
        videos.map((it, index) => (
          <div key={it._id} className="reel-item saved-card">
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              src={it.video}
              className="reel-video"
              muted
              loop
              playsInline
            />

            {/* Overlay content */}
            <div className="reel-overlay">
              <div className="reel-left">
                <p className="reel-desc">{it.description}</p>

                {/* Visit Store */}
                <Link
                  className="reel-visit"
                  to={
                    it.foodPartner
                      ? `/food-partner/${it.foodPartner}`
                      : "/food-partner/profile"
                  }
                >
                  Visit Store
                </Link>
              </div>

              <div className="reel-actions">
                {/* ❤️ Like */}
                <button
                  className={`action ${it.isLiked ? "liked" : ""}`}
                  onClick={() => toggleLike(it._id)}
                >
                  ❤️ <div className="count">{it.likeCount}</div>
                </button>

                {/* 💾 Save */}
                <button
                  className="action"
                  onClick={() => toggleSave(it._id)}
                  title="Unsave"
                >
                  💾 <div className="count">{it.saveCount}</div>
                </button>

                {/* 💬 Comment (disabled for now) */}
                <button className="action" disabled>
                  💬 <div className="count">{it.commentsCount}</div>
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p style={{ color: "#fff", textAlign: "center", marginTop: "20px" }}>
          ⭐ No saved videos yet.
        </p>
      )}
    </div>
  );
};

export default Saved;



