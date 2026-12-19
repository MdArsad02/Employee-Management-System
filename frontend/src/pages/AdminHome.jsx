
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import employeeApi from '../api/employeeApi'

function AdminHome() {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    const [stats, setStats] = useState({
        totalEmployees: 0,
        totalAttendance: 0,
        presentToday: 0,
        absentToday: 0,
        attendancePercentage: 0
    })

    const [recentEmployees, setRecentEmployees] = useState([])
    const [departmentStats, setDepartmentStats] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchDashboardStats() {
            try {
                const [employeeResponse, attendanceResponse] =
                    await Promise.all([
                        employeeApi.get('/employees'),
                        employeeApi.get('/attendance')
                    ])

                const employees = employeeResponse.data || []
                const attendance = attendanceResponse.data || []

                const today = new Date().toLocaleDateString('en-CA')

                const todayRecords = attendance.filter(
                    record => record.attendanceDate === today
                )

                const presentToday = todayRecords.filter(
                    record => record.status === 'PRESENT'
                ).length

                const absentToday = todayRecords.filter(
                    record => record.status === 'ABSENT'
                ).length

                const attendancePercentage = todayRecords.length > 0
                    ? Math.round(
                        (presentToday / todayRecords.length) * 100
                    )
                    : 0

                setStats({
                    totalEmployees: employees.length,
                    totalAttendance: attendance.length,
                    presentToday,
                    absentToday,
                    attendancePercentage
                })

                // Recent Employees
                const latestEmployees = [...employees]
                    .sort((a, b) => Number(b.id) - Number(a.id))
                    .slice(0, 5)

                setRecentEmployees(latestEmployees)

                // Department Distribution
                const departments = {}

                employees.forEach(employee => {
                    const department = employee.department || 'Unassigned'

                    departments[department] =
                        (departments[department] || 0) + 1
                })

                setDepartmentStats(
                    Object.entries(departments).map(([name, count]) => ({
                        name,
                        count
                    }))
                )

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load dashboard statistics.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchDashboardStats()
    }, [])

    const formatEmployeeId = (id) =>
        `EMP${String(id).padStart(3, '0')}`

    const statCards = [
        {
            title: 'Total Employees',
            value: stats.totalEmployees,
            icon: '👥',
            color: '#2563A6'
        },
        {
            title: 'Attendance Records',
            value: stats.totalAttendance,
            icon: '📋',
            color: '#0D9488'
        },
        {
            title: 'Present Today',
            value: stats.presentToday,
            icon: '✅',
            color: '#16A34A'
        },
        {
            title: 'Absent Today',
            value: stats.absentToday,
            icon: '❌',
            color: '#DC2626'
        },
        {
            title: 'Attendance Rate',
            value: `${stats.attendancePercentage}%`,
            icon: '📊',
            color: '#7C3AED'
        }
    ]

    return (
        <div className="container py-5">

            {/* Welcome Section */}
            <div
                className="rounded-4 p-4 p-md-5 mb-4"
                style={{
                    background: 'linear-gradient(120deg, #367fc1, #5B9BD5)',
                    color: 'white'
                }}
            >
                <h2 className="fw-bold">
                    Welcome, {user?.fullName || 'Admin'}!
                </h2>

                <p className="mb-0">
                    Manage your employees and monitor workplace activities
                    from your admin dashboard.
                </p>
            </div>

            {/* Dashboard Heading */}
            <div className="mb-4">
                <h3 className="fw-bold text-primary">
                    Admin Dashboard
                </h3>

                <p className="text-secondary">
                    Monitor your Employee Management System.
                </p>
            </div>

            {error && (
                <div className="alert alert-warning">
                    {error}
                </div>
            )}

            {/* Statistics */}
            <div className="row g-4 mb-5">
                {statCards.map(card => (
                    <div className="col-sm-6 col-lg-4 col-xl" key={card.title}>
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <p className="text-secondary mb-2">
                                            {card.title}
                                        </p>

                                        <h2 className="fw-bold mb-0">
                                            {loading ? '...' : card.value}
                                        </h2>
                                    </div>

                                    <div
                                        className="fs-2 rounded-3 p-3"
                                        style={{
                                            backgroundColor: `${card.color}18`
                                        }}
                                    >
                                        {card.icon}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Attendance Progress */}
            {!loading && !error && (
                <div className="card border-0 shadow-sm rounded-4 mb-5">
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="fw-bold mb-0">
                                Today's Attendance Rate
                            </h5>

                            <h5 className="fw-bold text-primary mb-0">
                                {stats.attendancePercentage}%
                            </h5>
                        </div>

                        <div
                            className="progress rounded-pill"
                            style={{ height: '14px' }}
                        >
                            <div
                                className="progress-bar"
                                role="progressbar"
                                style={{
                                    width: `${stats.attendancePercentage}%`,
                                    backgroundColor: '#16A34A'
                                }}
                                aria-valuenow={stats.attendancePercentage}
                                aria-valuemin="0"
                                aria-valuemax="100"
                            />
                        </div>

                        <small className="text-secondary mt-2 d-block">
                            Based on today's recorded attendance.
                        </small>
                    </div>
                </div>
            )}

            {/* Department Distribution */}
            <div className="card border-0 shadow-sm rounded-4 mb-5">
                <div className="card-body p-4">
                    <h4 className="fw-bold mb-4">
                        Department Distribution
                    </h4>

                    {loading ? (
                        <p className="text-secondary">
                            Loading department details...
                        </p>
                    ) : departmentStats.length === 0 ? (
                        <p className="text-secondary mb-0">
                            No department records found.
                        </p>
                    ) : (
                        departmentStats.map(department => {
                            const percentage = stats.totalEmployees > 0
                                ? Math.round(
                                    (department.count / stats.totalEmployees) * 100
                                )
                                : 0

                            return (
                                <div className="mb-4" key={department.name}>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="fw-semibold">
                                            {department.name}
                                        </span>

                                        <span className="text-secondary">
                                            {department.count} employees ({percentage}%)
                                        </span>
                                    </div>

                                    <div
                                        className="progress rounded-pill"
                                        style={{ height: '10px' }}
                                    >
                                        <div
                                            className="progress-bar"
                                            role="progressbar"
                                            style={{
                                                width: `${percentage}%`,
                                                backgroundColor: '#5B9BD5'
                                            }}
                                            aria-valuenow={percentage}
                                            aria-valuemin="0"
                                            aria-valuemax="100"
                                        />
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>

            {/* Recent Employees */}
            <div className="card border-0 shadow-sm rounded-4 mb-5">
                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold mb-0">
                            Recent Employees
                        </h4>

                        <Link
                            to="/employees"
                            className="btn btn-outline-primary btn-sm"
                        >
                            View All
                        </Link>
                    </div>

                    {loading ? (
                        <p className="text-secondary">
                            Loading recent employees...
                        </p>
                    ) : recentEmployees.length === 0 ? (
                        <div className="alert alert-info mb-0">
                            No employee records found.
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-primary">
                                <tr>
                                    <th>Employee ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                </tr>
                                </thead>

                                <tbody>
                                {recentEmployees.map(employee => (
                                    <tr key={employee.id}>
                                        <td>
                                            {formatEmployeeId(employee.id)}
                                        </td>

                                        <td>
                                            {employee.firstName} {employee.lastName}
                                        </td>

                                        <td>{employee.email}</td>

                                        <td>{employee.department}</td>

                                        <td>
                                            {employee.salary != null
                                                ? `₹${employee.salary}`
                                                : 'Not assigned'}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>

                            </table>
                        </div>
                    )}

                </div>
            </div>

            {/* Management Cards */}
            <h4 className="fw-bold mb-3">Management</h4>

            <div className="row g-4">

                <div className="col-md-6 col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="fs-1 mb-3">👥</div>
                            <h5 className="fw-bold">Manage Employees</h5>
                            <p className="text-secondary">
                                View, add, update and delete employee records.
                            </p>
                            <Link to="/employees" className="btn btn-primary">
                                View Employees →
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="fs-1 mb-3">➕</div>
                            <h5 className="fw-bold">Add Employee</h5>
                            <p className="text-secondary">
                                Register a new employee in the system.
                            </p>
                            <Link to="/employees/add" className="btn btn-primary">
                                Add Employee →
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body p-4">
                            <div className="fs-1 mb-3">📅</div>
                            <h5 className="fw-bold">Attendance</h5>
                            <p className="text-secondary">
                                Manage and monitor employee attendance.
                            </p>
                            <Link to="/attendance" className="btn btn-primary">
                                Manage Attendance →
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AdminHome
