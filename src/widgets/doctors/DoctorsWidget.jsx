import { useEffect, useState } from 'react'
import { useDoctors } from '../../app/store/hooks/useDoctors'

function DoctorsWidget() {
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

export default DoctorsWidget


