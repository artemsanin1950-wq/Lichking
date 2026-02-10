import { useState } from 'react'
import PatientsWidget from '../../widgets/patients/PatientsWidget'
import DoctorsWidget from '../../widgets/doctors/DoctorsWidget'
import AppointmentsWidget from '../../widgets/appointments/AppointmentsWidget'

function HospitalPage() {
  const [activeTab, setActiveTab] = useState('patients')

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="title">Система управления больницей</h1>
          <p className="subtitle">Работа с редакс тулкитом</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid var(--border-color)' }}>
            <button
              className="btn"
              onClick={() => setActiveTab('patients')}
              style={{
                background: activeTab === 'patients' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'patients' ? 'white' : 'var(--text-primary)',
                border: 'none',
                padding: '0.75rem 1.5rem',
                cursor: 'pointer',
                borderRadius: '8px 8px 0 0'
              }}
            >
              Пациенты
            </button>
            <button
              className="btn"
              onClick={() => setActiveTab('doctors')}
              style={{
                background: activeTab === 'doctors' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'doctors' ? 'white' : 'var(--text-primary)',
                border: 'none',
                padding: '0.75rem 1.5rem',
                cursor: 'pointer',
                borderRadius: '8px 8px 0 0'
              }}
            >
              Врачи
            </button>
            <button
              className="btn"
              onClick={() => setActiveTab('appointments')}
              style={{
                background: activeTab === 'appointments' ? 'var(--primary-color)' : 'transparent',
                color: activeTab === 'appointments' ? 'white' : 'var(--text-primary)',
                border: 'none',
                padding: '0.75rem 1.5rem',
                cursor: 'pointer',
                borderRadius: '8px 8px 0 0'
              }}
            >
              Записи на приём
            </button>
          </div>

          {activeTab === 'patients' && <PatientsWidget />}
          {activeTab === 'doctors' && <DoctorsWidget />}
          {activeTab === 'appointments' && <AppointmentsWidget />}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>shadeisreal© 2026</p>
        </div>
      </footer>
    </div>
  )
}

export default HospitalPage


