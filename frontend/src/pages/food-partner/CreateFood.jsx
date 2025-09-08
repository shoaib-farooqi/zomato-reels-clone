import React, { useState, useRef } from 'react'
import '../../styles/create-food.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreateFood = () => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const fileRef = useRef(null)

  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    setVideoFile(f)
    const url = URL.createObjectURL(f)
    setPreview(url)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !description.trim() || !videoFile) return alert('Please fill all fields and attach a video')

    const form = new FormData()
    form.append('name', name)
    form.append('description', description)
    form.append('video', videoFile)

    setLoading(true)
    try {
       await axios.post('http://localhost:4000/api/food', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true
      }).then (res => {
        console.log(res.data);
      })
      .catch(err => {
        console.error("failed to fetch foods",err);
      })
      
      navigate("/reel")
      alert('Food created')
      setName('')
      setDescription('')
      setVideoFile(null)
      setPreview(null)
      if (fileRef.current) fileRef.current.value = null
    } catch (err) {
      console.error(err)
      alert('Failed to create food')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-food-page">
      <main className="card">
        <header className="card-header">
          <h2 className="card-title">Create food item</h2>
          <p className="card-desc">Add a short video, a name and a brief description.</p>
        </header>

        <form className="create-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="label">Video</span>

            <div
              className="video-uploader"
              onClick={() => fileRef.current && fileRef.current.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                const f = e.dataTransfer.files && e.dataTransfer.files[0]
                if (!f) return
                setVideoFile(f)
                setPreview(URL.createObjectURL(f))
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  fileRef.current && fileRef.current.click()
                }
              }}
            >
              <svg className="video-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 4h10l6 6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor" opacity="0.12"/>
                <path d="M8 12.5v-5l5 2.5-5 2.5zM20 9.5l-4 2v4l4 2V9.5z" fill="currentColor" />
              </svg>

              <div className="uploader-text">Click or drop a short video</div>
              <div className="uploader-sub">MP4, MOV — keep it under 30s</div>
            </div>

            <input
              ref={fileRef}
              className="input file-input-hidden"
              type="file"
              accept="video/*"
              onChange={handleVideoChange}
            />
          </label>

          {preview && (
            <div className="preview">
              <video src={preview} controls muted loop className="preview-video" />

              <div className="preview-meta">
                <div className="file-name">{videoFile && videoFile.name}</div>
                <div className="preview-actions">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => fileRef.current && fileRef.current.click()}
                  >
                    Change
                  </button>

                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => {
                      setVideoFile(null)
                      setPreview(null)
                      if (fileRef.current) fileRef.current.value = null
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

          <label className="field">
            <span className="label">Name</span>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Give this food a name"
            />
          </label>

          <label className="field">
            <span className="label">Description</span>
            <textarea
              className="input textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description (max 2 lines shown in reel)"
              rows={3}
            />
          </label>

          <div className="actions">
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setName('')
                setDescription('')
                setVideoFile(null)
                setPreview(null)
                if (fileRef.current) fileRef.current.value = null
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default CreateFood