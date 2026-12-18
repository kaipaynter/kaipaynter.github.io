import React from 'react'
import '../assets/css/maintenance.css'

const MaintenancePage = () => (
  <main className="maintenance-page">
    <section className="maintenance-card" aria-labelledby="maintenance-title">
      <p className="maintenance-brand">Kai Paynter</p>
      <h1 id="maintenance-title">We&rsquo;ll be back soon</h1>
      <p>
        The website is currently undergoing maintenance. Please check back
        later.
      </p>
      <p>
        For urgent enquiries, contact{' '}
        <a href="mailto:info@kaipaynter.com">info@kaipaynter.com</a>.
      </p>
    </section>
  </main>
)

export default MaintenancePage
