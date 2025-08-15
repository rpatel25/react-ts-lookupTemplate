
import React, { useState } from 'react'

type FormValues = { name: string; email: string }

const SimpleForm: React.FC = () => {
  const [form, setForm] = useState<FormValues>({ name: '', email: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(JSON.stringify(form, null, 2))
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
      <div>
        <label>
          Name: <input name="name" value={form.name} onChange={handleChange} />
        </label>
      </div>
      <div>
        <label>
          Email: <input name="email" value={form.email} onChange={handleChange} />
        </label>
      </div>
      <button type="submit">Submit</button>
    </form>
  )
}

export default SimpleForm
