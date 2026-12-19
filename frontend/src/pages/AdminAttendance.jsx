
import { useEffect, useState } from 'react'

function AdminAttendance() {
    const [employees, setEmployees] = useState([])
    const [attendance, setAttendance] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const token = localStorage.getItem('token')

    const [formData, setFormData] = useState({
        employeeId: '',
        attendanceDate: new Date().toISOString().split('T')[0],
        checkIn: '',
        checkOut: '',
        status: 'PRESENT'
    })

    useEffect(() => {
        fetchEmployees()
        fetchAttendance()
    }, [])

    const fetchEmployees = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/employees', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (!response.ok) {
                throw new Error('Unable to load employees')
            }

            const data = await response.json()
            setEmployees(data)
        } catch (err) {
            setError(err.message)
        }
    }

    const fetchAttendance = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/attendance', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (!response.ok) {
                throw new Error('Unable to load attendance records')
            }

            const data = await response.json()
            setAttendance(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        try {
            const response = await fetch('http://localhost:8080/api/attendance', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    employee: {
                        id: Number(formData.employeeId)
                    },
                    attendanceDate: formData.attendanceDate,
                    checkIn: formData.checkIn || null,
                    checkOut: formData.checkOut || null,
                    status: formData.status
                })
            })

            if (!response.ok) {
                const result = await response.json()
                throw new Error(result.message || 'Failed to mark attendance')
            }

            alert('Attendance marked successfully!')

            setFormData({
                employeeId: '',
                attendanceDate: new Date().toISOString().split('T')[0],
                checkIn: '',
                checkOut: '',
                status: 'PRESENT'
            })

            fetchAttendance()
        } catch (err) {
            setError(err.message)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this attendance record?')) {
            return
        }

        try {
            const response = await fetch(
                `http://localhost:8080/api/attendance/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (!response.ok) {
                throw new Error('Failed to delete attendance')
            }

            setAttendance(prev => prev.filter(item => item.id !== id))
        } catch (err) {
            setError(err.message)
        }
    }

    if (loading) {
        return <div className="container py-5 text-center">Loading...</div>
    }

    return (
        <div className="container py-5">
            <h2 className="fw-bold text-primary mb-4">
                Admin Attendance Management
            </h2>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            <div className="card shadow-sm border-0 mb-4">
                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Mark Employee Attendance</h5>
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">Employee</label>
                                <select
                                    name="employeeId"
                                    className="form-select"
                                    value={formData.employeeId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Employee</option>
                                    {employees.map(employee => (
                                        <option key={employee.id} value={employee.id}>
                                            EMP{String(employee.id).padStart(3, '0')} - {employee.firstName} {employee.lastName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Attendance Date</label>
                                <input
                                    type="date"
                                    name="attendanceDate"
                                    className="form-control"
                                    value={formData.attendanceDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Check In</label>
                                <input
                                    type="time"
                                    name="checkIn"
                                    className="form-control"
                                    value={formData.checkIn}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Check Out</label>
                                <input
                                    type="time"
                                    name="checkOut"
                                    className="form-control"
                                    value={formData.checkOut}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Status</label>
                                <select
                                    name="status"
                                    className="form-select"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="PRESENT">Present</option>
                                    <option value="ABSENT">Absent</option>
                                    <option value="HALF_DAY">Half Day</option>
                                    <option value="LEAVE">Leave</option>
                                </select>
                            </div>

                            <div className="col-12">
                                <button type="submit" className="btn btn-primary">
                                    Mark Attendance
                                </button>
                            </div>

                        </div>
                    </form>
                </div>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">All Attendance Records</h5>
                </div>

                <div className="card-body table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                        <tr>
                            <th>Employee</th>
                            <th>Date</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                        </thead>

                        <tbody>
                        {attendance.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center py-4">
                                    No attendance records found.
                                </td>
                            </tr>
                        ) : (
                            attendance.map(item => (
                                <tr key={item.id}>
                                    <td>
                                        {item.employee?.firstName} {item.employee?.lastName}
                                    </td>
                                    <td>{item.attendanceDate}</td>
                                    <td>{item.checkIn || '-'}</td>
                                    <td>{item.checkOut || '-'}</td>
                                    <td>
                                            <span className="badge bg-info text-dark">
                                                {item.status}
                                            </span>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminAttendance
