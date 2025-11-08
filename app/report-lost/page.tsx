'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function ReportLost() {
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    location: '',
    date: '',
    time: '',
    description: '',
    contactName: '',
    contactEmail: '',
    contactPhone: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Lost item reported successfully! Our team will contact you if it is found.')
    setFormData({
      itemName: '',
      category: '',
      location: '',
      date: '',
      time: '',
      description: '',
      contactName: '',
      contactEmail: '',
      contactPhone: ''
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <Link href="/" className="logo">
            NSUT <span>Lost & Found</span>
          </Link>
          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/report-lost">Report Lost</Link></li>
            <li><Link href="/found-items">Found Items</Link></li>
          </ul>
        </div>
      </nav>

      <section className="form-section">
        <div className="container">
          <div className="form-container">
            <h1>Report Lost Item</h1>
            <p className="subtitle">Fill out the form below to report your lost item. We'll notify you if it's found.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="itemName">Item Name *</label>
                <input
                  type="text"
                  id="itemName"
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleChange}
                  placeholder="e.g., Black Wallet, iPhone 13"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Books">Books & Stationery</option>
                  <option value="IDs">ID Cards & Documents</option>
                  <option value="Keys">Keys</option>
                  <option value="Bags">Bags & Backpacks</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date Lost *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Approximate Time</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="location">Location Lost *</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., Library, Canteen, Block-A"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Any additional details that might help identify your item..."
                />
              </div>

              <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>Contact Information</h3>

              <div className="form-group">
                <label htmlFor="contactName">Your Name *</label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactEmail">Email *</label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    placeholder="your.email@nsut.ac.in"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contactPhone">Phone Number *</label>
                  <input
                    type="tel"
                    id="contactPhone"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Submit Report
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 NSUT Lost & Found Portal. All rights reserved.</p>
          <p>Netaji Subhas University of Technology</p>
        </div>
      </footer>
    </>
  )
}
