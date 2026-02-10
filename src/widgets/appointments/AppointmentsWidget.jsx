import { useEffect, useState } from 'react'
import { useAppointments } from '../../app/store/hooks/useAppointments'

function AppointmentsWidget() {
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

export default AppointmentsWidget


