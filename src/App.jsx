import { useState, useEffect } from 'react'
import './App.css'
import { usePatients } from './store/hooks/usePatients'
import { useDoctors } from './store/hooks/useDoctors'
import { useAppointments } from './store/hooks/useAppointments'

function PatientsList() {
  const [selectedPatientId, setSelectedPatientId] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  
  const {
    filteredPatients,
    selectedPatient,
    loading,
    error,
    loadPatients,
    loadPatientById,
    setSelectedPatient,
    clearSelectedPatient,
    setSearchFilter,
    clearError,
  } = usePatients()

  useEffect(() => {
    loadPatients()
  }, [])

  useEffect(() => {
    if (selectedPatientId) {
      loadPatientById(selectedPatientId)
    }
  }, [selectedPatientId])

  useEffect(() => {
    setSearchFilter(searchValue)
  }, [searchValue])

  const handlePatientClick = (patient) => {
    if (selectedPatientId === patient.id) {
      setSelectedPatientId(null)
      clearSelectedPatient()
    } else {
      setSelectedPatientId(patient.id)
      setSelectedPatient(patient)
    }
  }

  if (loading && filteredPatients.length === 0) return <div className="loading">Загрузка пациентов...</div>
  if (error) {
    return (
      <div className="error">
        Ошибка: {error}
        <button onClick={clearError} style={{ marginLeft: '1rem' }}>Закрыть</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Список пациентов</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            className="input"
            placeholder="Поиск по имени или email"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            style={{ width: '250px' }}
          />
          <button className="btn btn-primary" onClick={() => loadPatients()}>
            Обновить
          </button>
        </div>
      </div>
      <div className="grid">
        {filteredPatients.map(patient => (
          <div
            key={patient.id}
            className="card"
            onClick={() => handlePatientClick(patient)}
            style={{ cursor: 'pointer', border: selectedPatientId === patient.id ? '2px solid var(--primary-color)' : '2px solid transparent' }}
          >
            <h3>{patient.name}</h3>
            <p><strong>Email:</strong> {patient.email}</p>
            <p><strong>Телефон:</strong> {patient.phone}</p>
            <p><strong>Город:</strong> {patient.address?.city}</p>
            {selectedPatientId === patient.id && selectedPatient && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
                <h4>Детали профиля</h4>
                {loading ? (
                  <p>Загрузка профиля...</p>
                ) : (
                  <>
                    <p><strong>Username:</strong> {selectedPatient.username}</p>
                    <p><strong>Website:</strong> {selectedPatient.website}</p>
                    <p><strong>Компания:</strong> {selectedPatient.company?.name}</p>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function DoctorsList() {
  const [selectedDoctorId, setSelectedDoctorId] = useState(null)
  
  const {
    doctors,
    selectedDoctor,
    loading,
    error,
    loadDoctors,
    loadDoctorById,
    setSelectedDoctor,
    clearSelectedDoctor,
    clearError,
  } = useDoctors()

  useEffect(() => {
    loadDoctors()
  }, [])

  useEffect(() => {
    if (selectedDoctorId) {
      loadDoctorById(selectedDoctorId)
    }
  }, [selectedDoctorId])

  const handleDoctorClick = (doctor) => {
    if (selectedDoctorId === doctor.id) {
      setSelectedDoctorId(null)
      clearSelectedDoctor()
    } else {
      setSelectedDoctorId(doctor.id)
      setSelectedDoctor(doctor)
    }
  }

  if (loading && doctors.length === 0) return <div className="loading">Загрузка врачей...</div>
  if (error) {
    return (
      <div className="error">
        Ошибка: {error}
        <button onClick={clearError} style={{ marginLeft: '1rem' }}>Закрыть</button>
      </div>
    )
  }

  return (
    <div>
      <h2>Наши врачи</h2>
      <div className="grid">
        {doctors.map(doctor => (
          <div
            key={doctor.id}
            className="card"
            onClick={() => handleDoctorClick(doctor)}
            style={{ cursor: 'pointer', border: selectedDoctorId === doctor.id ? '2px solid var(--primary-color)' : '2px solid transparent' }}
          >
            <h3>{doctor.name}</h3>
            <p><strong>Специализация:</strong> {doctor.specialization}</p>
            <p><strong>Опыт работы:</strong> {doctor.experience}</p>
            <p>{doctor.description}</p>
            {selectedDoctorId === doctor.id && selectedDoctor && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
                <h4>Детали профиля</h4>
                <p><strong>Полное описание:</strong> {selectedDoctor.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function AppointmentsList() {
  const [newAppointment, setNewAppointment] = useState({ patientName: '', date: '', time: '', notes: '' })
  const [showForm, setShowForm] = useState(false)
  const [statusFilter, setStatusFilter] = useState('')
  
  const {
    filteredAppointments,
    loading,
    error,
    stats,
    loadAppointments,
    addAppointment,
    removeAppointment,
    setStatusFilter: setStatusFilterAction,
    clearFilters,
    clearError,
  } = useAppointments()

  useEffect(() => {
    loadAppointments()
  }, [])

  useEffect(() => {
    setStatusFilterAction(statusFilter)
  }, [statusFilter])

  const handleCreateAppointment = async () => {
    if (!newAppointment.patientName.trim()) {
      return
    }

    try {
      await addAppointment({
        patientName: newAppointment.patientName,
        date: newAppointment.date || new Date().toLocaleDateString('ru-RU'),
        time: newAppointment.time || '10:00',
        notes: newAppointment.notes,
        doctorId: 1,
      })
      setNewAppointment({ patientName: '', date: '', time: '', notes: '' })
      setShowForm(false)
    } catch (err) {
      console.error('Ошибка при создании записи:', err)
    }
  }

  const handleDeleteAppointment = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      return
    }

    try {
      await removeAppointment(id)
    } catch (err) {
      console.error('Ошибка при удалении записи:', err)
    }
  }

  if (loading && filteredAppointments.length === 0) return <div className="loading">Загрузка записей...</div>
  if (error) {
    return (
      <div className="error">
        Ошибка: {error}
        <button onClick={clearError} style={{ marginLeft: '1rem' }}>Закрыть</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Записи на приём</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <select
            className="select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="">Все статусы</option>
            <option value="Запланировано">Запланировано</option>
            <option value="В процессе">В процессе</option>
            <option value="Завершено">Завершено</option>
          </select>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Отмена' : 'Добавить запись'}
          </button>
        </div>
      </div>

      {stats && (
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <div className="card" style={{ padding: '0.75rem', flex: 1 }}>
            <strong>Всего:</strong> {stats.total}
          </div>
          <div className="card" style={{ padding: '0.75rem', flex: 1 }}>
            <strong>Запланировано:</strong> {stats.planned}
          </div>
          <div className="card" style={{ padding: '0.75rem', flex: 1 }}>
            <strong>В процессе:</strong> {stats.inProgress}
          </div>
          <div className="card" style={{ padding: '0.75rem', flex: 1 }}>
            <strong>Завершено:</strong> {stats.completed}
          </div>
        </div>
      )}

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>Новая запись на приём</h3>
          <div className="form-group">
            <label>Имя пациента</label>
            <input
              type="text"
              className="input"
              value={newAppointment.patientName}
              onChange={(e) => setNewAppointment({ ...newAppointment, patientName: e.target.value })}
              placeholder="Введите имя пациента"
            />
          </div>
          <div className="form-group">
            <label>Дата</label>
            <input
              type="date"
              className="input"
              value={newAppointment.date}
              onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Время</label>
            <input
              type="time"
              className="input"
              value={newAppointment.time}
              onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Примечания</label>
            <textarea
              className="textarea"
              value={newAppointment.notes}
              onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
              placeholder="Дополнительная информация"
            />
          </div>
          <button
            className="btn btn-success"
            onClick={handleCreateAppointment}
            disabled={loading}
          >
            {loading ? 'Создание...' : 'Создать запись'}
          </button>
        </div>
      )}

      <div className="grid">
        {filteredAppointments.map(appointment => (
          <div key={appointment.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3>{appointment.patientName}</h3>
                <p><strong>Дата:</strong> {appointment.date}</p>
                <p><strong>Время:</strong> {appointment.time}</p>
                <p>
                  <span className={`badge ${
                    appointment.status === 'Завершено' ? 'badge-success' :
                    appointment.status === 'В процессе' ? 'badge-warning' :
                    'badge-danger'
                  }`}>
                    {appointment.status}
                  </span>
                </p>
                <p>{appointment.notes}</p>
              </div>
              <button
                className="btn btn-danger"
                onClick={() => handleDeleteAppointment(appointment.id)}
                disabled={loading}
                style={{ marginLeft: '1rem' }}
              >
                {loading ? '...' : '×'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('patients')

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="title">Система управления больницей</h1>
          <p className="subtitle">Интеграция Redux Toolkit для управления состоянием</p>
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

          {activeTab === 'patients' && <PatientsList />}
          {activeTab === 'doctors' && <DoctorsList />}
          {activeTab === 'appointments' && <AppointmentsList />}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Система управления больницей © 2024 | Redux Toolkit Integration</p>
        </div>
      </footer>
    </div>
  )
}

export default App
