// import React, { useEffect, useRef, useState } from 'react'
// import '../../styles/reel.css'
// import axios from 'axios'
// import { Link } from 'react-router-dom'

// const Reel = () => {
//   const [videos, setVideos] = useState([])
//   const containerRef = useRef(null)
//   const videoRefs = useRef(new Map())

//   // Fetch videos from backend
//   useEffect(() => {
//     axios.get("http://localhost:4000/api/food", { withCredentials: true })
//       .then(response => {
//         console.log(response.data) 
//         setVideos(response.data.foodItems)   // ✅ correct response
//       })
//       .catch(err => console.error(err))
//   }, [])

//   // Handle autoplay / pause
//   useEffect(() => {
//     if (!videos.length) return   // ✅ guard against empty array

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           const id = entry.target.dataset.id   // ✅ fixed
//           const vid = videoRefs.current.get(id)
//           if (!vid) return

//           if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
//             vid.play().catch(() => { })
//           } else {
//             vid.pause()
//           }
//         })
//       },
//       { threshold: [0.5, 0.75, 1] }
//     )

//     const items = containerRef.current?.querySelectorAll('.reel-item') || []
//     items.forEach((it) => observer.observe(it))

//     // ✅ ensure first visible video plays
//     const firstVideo = videoRefs.current.get(videos[0]._id)
//     if (firstVideo) firstVideo.play().catch(() => { })

//     return () => observer.disconnect()
//   }, [videos])   // ✅ re-run when videos update

//   return (
//     <div className="reel-list" ref={containerRef} role="list">
//       {videos.map((v) => (
//         <section
//           className="reel-item"
//           key={v._id}
//           data-id={v._id}   // ✅ matches dataset.id
//           role="listitem"
//         >
//           <video
//             className="reel-video"
//             ref={(el) => {
//               if (el) videoRefs.current.set(v._id, el)
//             }}
//             src={v.video}   // ✅ changed from v.src → v.video
//             playsInline
//             muted
//             loop
//             preload="metadata"
//           />

//           <div className="reel-overlay">
//             <div className="reel-left">
//               <div className="reel-desc" title={v.description}>{v.description}</div>
//               <Link className="reel-visit" to={v.foodPartner ? `/food-partner/${v.foodPartner}` : '/food-partner/profile'}>Visit store</Link>
//             </div>

//             <div className="reel-actions">
//               <div className="action" aria-hidden>
//                 <svg viewBox="0 0 24 24" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
//                 <div className="count">{v.likes ?? 0}</div>
//               </div>

//               <div className="action" aria-hidden>
//                 <svg viewBox="0 0 24 24" strokeWidth="1.5"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
//                 <div className="count">{v.saves ?? 0}</div>
//               </div>

//               <div className="action" aria-hidden>
//                 <svg viewBox="0 0 24 24" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg>
//                 <div className="count">{v.comments ?? 0}</div>
//               </div>
//             </div>
//           </div>
//         </section>
//       ))}

//       <nav className="bottom-nav" role="navigation" aria-label="main">
//         <div className="nav-left">
//           <Link className="nav-item" to="/">
//             <svg viewBox="0 0 24 24" strokeWidth="1.5"><path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-4v-6H8v6H4a1 1 0 0 1-1-1z"/></svg>
//             <div style={{fontSize:12}}>home</div>
//           </Link>
//         </div>

//         <div className="nav-center">
//           <Link className="nav-item" to="/reel">Reels</Link>
//         </div>

//         <div className="nav-left">
//           <Link className="nav-item" to="/saved">
//             <svg viewBox="0 0 24 24" strokeWidth="1.5"><path d="M6 2h12v20l-6-4-6 4V2z"/></svg>
//             <div style={{fontSize:12}}>saved</div>
//           </Link>
//         </div>
//       </nav>
//     </div>
//   )
// }

// export default Reel


// Reel.jsx
import React, { useEffect, useRef, useState } from 'react'
import '../../styles/reel.css'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Reel = () => {
  const [videos, setVideos] = useState([])
  const containerRef = useRef(null)
  const videoRefs = useRef(new Map())

  // Fetch videos from backend
  useEffect(() => {
    axios
      .get('http://localhost:4000/api/food', { withCredentials: true })
      .then((response) => setVideos(response.data.foodItems))
      .catch((err) => console.error(err))
  }, [])

  // Autoplay / pause logic
  useEffect(() => {
    if (!videos.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.dataset.id
          const vid = videoRefs.current.get(id)
          if (!vid) return

          if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
            vid.play().catch(() => {})
          } else {
            vid.pause()
          }
        })
      },
      { threshold: [0.5, 0.75, 1] }
    )

    const items = containerRef.current?.querySelectorAll('.reel-item') || []
    items.forEach((it) => observer.observe(it))

    const firstVideo = videoRefs.current.get(videos[0]?._id)
    if (firstVideo) firstVideo.play().catch(() => {})

    return () => observer.disconnect()
  }, [videos])

  // -------- Handlers --------
  const likeVideo = async (item) => {
    try {
      const response = await axios.post(
        'http://localhost:4000/api/food/like',
        { foodId: item._id },
        { withCredentials: true }
      )

      if (response.data.like) {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, likeCount: (v.likeCount || 0) + 1 } : v
          )
        )
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, likeCount: (v.likeCount || 1) - 1 } : v
          )
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  const saveVideo = async (item) => {
    try {
      const response = await axios.post(
        'http://localhost:4000/api/food/save',
        { foodId: item._id },
        { withCredentials: true }
      )

      if (response.data.save) {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, saveCount: (v.saveCount || 0) + 1 } : v
          )
        )
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, saveCount: (v.saveCount || 1) - 1 } : v
          )
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleComment = async (id) => {
    const comment = prompt('Enter your comment:')
    if (!comment) return

    setVideos((prev) =>
      prev.map((v) =>
        v._id === id ? { ...v, comments: (v.comments || 0) + 1 } : v
      )
    )

    try {
      await axios.post(
        `http://localhost:4000/api/food/${id}/comment`,
        { text: comment },
        { withCredentials: true }
      )
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="reel-list" ref={containerRef} role="list">
      {videos.map((v) => (
        <section
          className="reel-item"
          key={v._id}
          data-id={v._id}
          role="listitem"
        >
          <video
            className="reel-video"
            ref={(el) => {
              if (el) videoRefs.current.set(v._id, el)
            }}
            src={v.video}
            playsInline
            muted
            loop
            preload="metadata"
          />

          <div className="reel-overlay">
            <div className="reel-left">
              <div className="reel-desc" title={v.description}>
                {v.description}
              </div>
              <Link
                className="reel-visit"
                to={
                  v.foodPartner
                    ? `/food-partner/${v.foodPartner}`
                    : '/food-partner/profile'
                }
              >
                Visit store
              </Link>
            </div>

            <div className="reel-actions">
              {/* ❤️ Like */}
              <button
                className="action"
                onClick={() => likeVideo(v)}
                aria-label="Like"
              >
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <div className="count">{v.likeCount ?? 0}</div>
              </button>

              {/* 📌 Save */}
              <button
                className="action"
                onClick={() => saveVideo(v)}
                aria-label="Save"
              >
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
                <div className="count">{v.saveCount ?? 0}</div>
              </button>

              {/* 💬 Comment */}
              <button
                className="action"
                onClick={() => handleComment(v._id)}
                aria-label="Comment"
              >
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
                </svg>
                <div className="count">{v.comments ?? 0}</div>
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* Bottom Nav */}
      <nav className="bottom-nav" role="navigation" aria-label="main">
        <div className="nav-left">
          <Link className="nav-item" to="/">
            <svg viewBox="0 0 24 24" strokeWidth="1.5">
              <path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-4v-6H8v6H4a1 1 0 0 1-1-1z" />
            </svg>
            <div style={{ fontSize: 12 }}>home</div>
          </Link>
        </div>

        <div className="nav-center">
          <Link className="nav-item" to="/reel">
            Reels
          </Link>
        </div>

        <div className="nav-left">
          <Link className="nav-item" to="/saved">
            <svg viewBox="0 0 24 24" strokeWidth="1.5">
              <path d="M6 2h12v20l-6-4-6 4V2z" />
            </svg>
            <div style={{ fontSize: 12 }}>saved</div>
          </Link>
        </div>
      </nav>
    </div>
  )
}

export default Reel

