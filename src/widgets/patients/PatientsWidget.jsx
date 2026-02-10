import { useEffect, useState } from 'react'
import { usePatients } from '../../app/store/hooks/usePatients'

function PatientsWidget() {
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

export default PatientsWidget


