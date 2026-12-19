
import { useEffect, useState } from 'react'

function MyAttendance() {
    const [attendanceData, setAttendanceData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    'http://localhost:8080/api/attendance/my',
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                if (!response.ok) {
                    throw new Error('Unable to load attendance records.')
                }

                const data = await response.json()
                setAttendanceData(data)

            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchAttendance()
    }, [])

    const presentDays = attendanceData.filter(
        record => record.status === 'PRESENT'
    ).length

    const absentDays = attendanceData.filter(
        record => record.status === 'ABSENT'
    ).length

    const halfDays = attendanceData.filter(
        record => record.status === 'HALF_DAY'
    ).length

    const leaveDays = attendanceData.filter(
        record => record.status === 'LEAVE'
    ).length

    const formatTime = (time) => {
        if (!time) return '--'

        const [hours, minutes] = time.split(':')
        const date = new Date()
        date.setHours(Number(hours), Number(minutes))

        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const formatDate = (dateString) => {
        if (!dateString) return '--'

        const [year, month, day] = dateString.split('-')
        return `${day}/${month}/${year}`
    }

    const formatStatus = (status) => {
        if (!status) return 'Unknown'
        return status.replace('_', ' ')
    }

    const getStatusClass = (status) => {
        switch (status) {
            case 'PRESENT':
                return 'bg-success'
            case 'ABSENT':
                return 'bg-danger'
            case 'HALF_DAY':
                return 'bg-warning text-dark'
            case 'LEAVE':
                return 'bg-info text-dark'
            default:
                return 'bg-secondary'
        }
    }

    const statCards = [
        {
            title: 'Total Records',
            value: attendanceData.length,
            color: '#2563A6',
            icon: '📋'
        },
        {
            title: 'Present Days',
            value: presentDays,
            color: '#16A34A',
            icon: '✅'
        },
        {
            title: 'Absent Days',
            value: absentDays,
            color: '#DC2626',
            icon: '❌'
        },
        {
            title: 'Half Days',
            value: halfDays,
            color: '#D97706',
            icon: '🕒'
        },
        {
            title: 'Leave Days',
            value: leaveDays,
            color: '#0891B2',
            icon: '🏖️'
        }
    ]

    return (
        <div className="container py-5">

            {/* Page Heading */}
            <div className="mb-4">
                <h2 className="fw-bold text-primary">
                    My Attendance
                </h2>
                <p className="text-secondary">
                    Track your attendance and review your work history.
                </p>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                    <p className="mt-2">Loading attendance...</p>
                </div>
            ) : error ? (
                <div className="alert alert-danger">
                    {error}
                </div>
            ) : (
                <>
                    {/* Attendance Statistics */}
                    <div className="row g-3 mb-5">
                        {statCards.map((card) => (
                            <div className="col-sm-6 col-lg" key={card.title}>
                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                    <div className="card-body p-3">
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div>
                                                <p className="text-secondary mb-2">
                                                    {card.title}
                                                </p>
                                                <h3
                                                    className="fw-bold mb-0"
                                                    style={{ color: card.color }}
                                                >
                                                    {card.value}
                                                </h3>
                                            </div>

                                            <span className="fs-3">
                                                {card.icon}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Attendance History */}
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

                        <div
                            className="card-header text-white py-3"
                            style={{ backgroundColor: '#5B9BD5' }}
                        >
                            <h5 className="mb-0 fw-bold">
                                Attendance History
                            </h5>
                        </div>

                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-primary">
                                <tr>
                                    <th>Date</th>
                                    <th>Check In</th>
                                    <th>Check Out</th>
                                    <th>Status</th>
                                </tr>
                                </thead>

                                <tbody>
                                {attendanceData.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="text-center py-5 text-secondary"
                                        >
                                            No attendance records found.
                                        </td>
                                    </tr>
                                ) : (
                                    [...attendanceData]
                                        .sort((a, b) =>
                                            b.attendanceDate.localeCompare(
                                                a.attendanceDate
                                            )
                                        )
                                        .map(record => (
                                            <tr key={record.id}>
                                                <td className="fw-semibold">
                                                    {formatDate(record.attendanceDate)}
                                                </td>

                                                <td>
                                                    {formatTime(record.checkIn)}
                                                </td>

                                                <td>
                                                    {formatTime(record.checkOut)}
                                                </td>

                                                <td>
                                                        <span
                                                            className={`badge ${getStatusClass(record.status)}`}
                                                        >
                                                            {formatStatus(record.status)}
                                                        </span>
                                                </td>
                                            </tr>
                                        ))
                                )}
                                </tbody>

                            </table>
                        </div>
                    </div>

                    <p className="text-secondary small mt-3">
                        Attendance information is maintained by your administrator.
                    </p>
                </>
            )}
        </div>
    )
}

export default MyAttendance
