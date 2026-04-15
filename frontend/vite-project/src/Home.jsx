import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '' })
  const navigate = useNavigate()

  const handleSubmit = async () => {
    try {
      if (!form.name || !form.email || !form.mobile) {
        alert('Please fill all fields')
        return
      }

      await axios.post('http://localhost:5000/api/user', form)
      alert('Email Sent Successfully!')
      navigate('/upload', { state: form })
    } catch (err) {
      alert('Error sending data')
    }
  }

  return (
    <div className="container">
      <h2>User Details</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" type="email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Mobile" onChange={e => setForm({ ...form, mobile: e.target.value })} />
      <button onClick={handleSubmit}>Next</button>
    </div>
  )
}