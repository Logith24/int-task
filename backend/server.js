const express = require('express')
const cors = require('cors')
const nodemailer = require('nodemailer')
const multer = require('multer')

const app = express()
app.use(cors())
app.use(express.json())

// File Upload Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
})

const upload = multer({ storage })

// Email Config
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'logithsaravanan7921@gmail.com',
    pass: 'lhvj zrau beqa lqml'
  }
})

// Step 1 API
app.post('/api/user', async (req, res) => {
  const { name, email, mobile } = req.body

  try {
    await transporter.sendMail({
      from: 'logithsaravanan7921@gmail.com',
      to: email,
      subject: 'Form Submitted',
      text: `Hello ${name}, your form submitted successfully.`
    })

    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Mail failed' })
  }
})

// Upload API
app.post('/api/upload', upload.fields([
  { name: 'resume' },
  { name: '10th' },
  { name: '11th' },
  { name: '12th' }
]), async (req, res) => {

  const { email } = req.body

  try {
    await transporter.sendMail({
      from: 'logithsaravanan7921@gmail.com',
      to: email,
      subject: 'Documents Uploaded',
      text: 'Your documents uploaded successfully.'
    })

    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Upload mail failed' })
  }
})

app.listen(5000, () => console.log('Server running on http://localhost:5000'))
