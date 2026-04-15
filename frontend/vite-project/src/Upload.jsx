import { useState } from 'react'
import axios from 'axios'
import { useLocation } from 'react-router-dom'

export default function Upload() {
  const [files, setFiles] = useState({})
  const location = useLocation()
  const user = location.state

  const handleUpload = async () => {
    try {
      const formData = new FormData()

      Object.keys(files).forEach(key => {
        formData.append(key, files[key])
      })

      formData.append('email', user.email)

      await axios.post('http://localhost:5000/api/upload', formData)
      alert('✅ Documents uploaded & mail sent!')
    } catch (err) {
      alert('❌ Upload failed')
    }
  }

  const docs = ['resume', '10th', '11th', '12th']

  return (
    <div className="grid">
      {docs.map(type => (
        <div className="card" key={type}>
          <h3>{type.toUpperCase()}</h3>
          <input type="file" onChange={e => setFiles({ ...files, [type]: e.target.files[0] })} />
        </div>
      ))}
      <button className="uploadBtn" onClick={handleUpload}>Upload Documents</button> 
    </div>
  )
}