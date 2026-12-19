
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function EmployeeHome() {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    const [attendance, setAttendance] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    'http://localhost:8080/api/attendance/my',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                if (!response.ok) {
                    throw new Error('Unable to load attendance overview.')
                }

                const data = await response.json()
                setAttendance(Array.isArray(data) ? data : [])
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchAttendance()
    }, [])

    const presentDays = attendance.filter(
        item => item.status === 'PRESENT'
    ).length

    const absentDays = attendance.filter(
        item => item.status === 'ABSENT'
    ).length

    const halfDays = attendance.filter(
        item => item.status === 'HALF_DAY'
    ).length

    const leaveDays = attendance.filter(
        item => item.status === 'LEAVE'
    ).length

    const recentAttendance = [...attendance]
        .sort((a, b) =>
            b.attendanceDate.localeCompare(a.attendanceDate)
        )
        .slice(0, 5)

    const formatDate = (date) => {
        if (!date) return '-'

        return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB')
    }

    const summaryCards = [
        { title: 'Total Records', value: attendance.length, icon: '📋' },
        { title: 'Present Days', value: presentDays, icon: '✅' },
        { title: 'Absent Days', value: absentDays, icon: '❌' },
        { title: 'Half Days', value: halfDays, icon: '🕒' },
        { title: 'Leave Days', value: leaveDays, icon: '🏖️' }
    ]

    return (
        <div className="container py-5">

            <div
                className="rounded-4 p-4 p-md-5 mb-4"
                style={{
                    background: 'linear-gradient(120deg, #367fc1, #5B9BD5)',
                    color: 'white'
                }}
            >
                <h2 className="fw-bold">
                    Welcome, {user?.fullName || 'Employee'}!
                </h2>

                <p className="mb-0">
                    Welcome to your personal employee dashboard.
                    Manage your profile and track your attendance.
                </p>
            </div>

            <div className="mb-4">
                <h3 className="fw-bold text-primary">
                    Employee Dashboard
                </h3>
                <p className="text-secondary">
                    Access your personal information and workplace records.
                </p>
            </div>

            <div className="row g-4 mb-5">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="fs-1 mb-3">👤</div>
                            <h5 className="fw-bold">My Profile</h5>
                            <p className="text-secondary">
                                View your personal and professional details.
                            </p>
                            <Link to="/my-profile" className="btn btn-primary">
                                View Profile →
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="fs-1 mb-3">📅</div>
                            <h5 className="fw-bold">My Attendance</h5>
                            <p className="text-secondary">
                                Check your attendance records and working days.
                            </p>
                            <Link to="/my-attendance" className="btn btn-primary">
                                View Attendance →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-3">
                <h4 className="fw-bold text-primary">Attendance Overview</h4>
                <p className="text-secondary">
                    Your attendance summary.
                </p>
            </div>

            {loading ? (
                <p className="text-secondary">Loading attendance overview...</p>
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : (
                <>
                    <div className="row g-3 mb-5">
                        {summaryCards.map((card, index) => (
                            <div className="col-6 col-md-4 col-lg" key={index}>
                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                    <div className="card-body p-3">
                                        <div className="fs-3 mb-2">{card.icon}</div>
                                        <h4 className="fw-bold mb-1">
                                            {card.value}
                                        </h4>
                                        <small className="text-secondary">
                                            {card.title}
                                        </small>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="fw-bold mb-0">
                                    Recent Attendance
                                </h5>
                                <Link to="/my-attendance" className="text-primary text-decoration-none">
                                    View All →
                                </Link>
                            </div>

                            {recentAttendance.length === 0 ? (
                                <p className="text-secondary mb-0">
                                    No attendance records available.
                                </p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table align-middle">
                                        <thead className="table-light">
                                        <tr>
                                            <th>Date</th>
                                            <th>Check In</th>
                                            <th>Check Out</th>
                                            <th>Status</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {recentAttendance.map(record => (
                                            <tr key={record.id}>
                                                <td>{formatDate(record.attendanceDate)}</td>
                                                <td>{record.checkIn || '-'}</td>
                                                <td>{record.checkOut || '-'}</td>
                                                <td>
                                                        <span className={`badge ${
                                                            record.status === 'PRESENT'
                                                                ? 'bg-success'
                                                                : record.status === 'ABSENT'
                                                                    ? 'bg-danger'
                                                                    : record.status === 'LEAVE'
                                                                        ? 'bg-info text-dark'
                                                                        : 'bg-warning text-dark'
                                                        }`}>
                                                            {record.status}
                                                        </span>
                                                </td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}

        </div>
    )
}

export default EmployeeHome
