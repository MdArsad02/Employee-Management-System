
import { useEffect, useState } from 'react'

function MyProfile() {
    const [employee, setEmployee] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    'http://localhost:8080/api/employee/me',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                if (!response.ok) {
                    throw new Error('Unable to load employee profile.')
                }

                const data = await response.json()
                setEmployee(data)

            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [])

    const formatEmployeeId = (id) =>
        `EMP${String(id).padStart(3, '0')}`

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <h4>Loading profile...</h4>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        )
    }

    if (!employee) {
        return (
            <div className="container py-5">
                <div className="alert alert-warning">
                    Employee profile not found.
                </div>
            </div>
        )
    }

    const profileDetails = [
        { label: 'Employee ID', value: formatEmployeeId(employee.id) },
        { label: 'First Name', value: employee.firstName },
        { label: 'Last Name', value: employee.lastName },
        { label: 'Email Address', value: employee.email },
        { label: 'Phone Number', value: employee.phone || 'Not provided' },
        { label: 'Department', value: employee.department },
        { label: 'Job Title', value: employee.jobTitle },
        {
            label: 'Monthly Salary',
            value: employee.salary != null
                ? `₹${Number(employee.salary).toLocaleString('en-IN')}`
                : 'Not assigned'
        }
    ]

    return (
        <div className="container py-5">

            <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">
                    My Profile
                </h2>
                <p className="text-secondary">
                    View your personal and professional information.
                </p>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-9">

                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

                        {/* Profile Header */}
                        <div
                            className="text-white text-center py-5"
                            style={{
                                background: 'linear-gradient(120deg, #367fc1, #5B9BD5)'
                            }}
                        >
                            <div
                                className="rounded-circle d-inline-flex justify-content-center align-items-center bg-white mb-3"
                                style={{
                                    width: '100px',
                                    height: '100px',
                                    color: '#2878B8',
                                    fontSize: '42px'
                                }}
                            >
                                👤
                            </div>

                            <h3 className="fw-bold mb-1">
                                {employee.firstName} {employee.lastName}
                            </h3>

                            <p className="mb-1">
                                {employee.jobTitle || 'Employee'}
                            </p>

                            <span className="badge bg-light text-primary px-3 py-2">
                                {formatEmployeeId(employee.id)}
                            </span>
                        </div>

                        {/* Profile Information */}
                        <div className="card-body p-4 p-md-5">

                            <h5 className="fw-bold text-primary mb-4">
                                Personal Information
                            </h5>

                            <div className="row g-4">
                                {profileDetails.map((detail) => (
                                    <div
                                        className="col-md-6"
                                        key={detail.label}
                                    >
                                        <div
                                            className="p-3 rounded-3 h-100"
                                            style={{
                                                backgroundColor: '#F1F7FC'
                                            }}
                                        >
                                            <small className="text-secondary d-block mb-1">
                                                {detail.label}
                                            </small>

                                            <strong className="text-dark">
                                                {detail.value || 'Not provided'}
                                            </strong>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="text-center mt-5">
                                <p className="text-secondary mb-0">
                                    For changes to your employee information,
                                    please contact your administrator.
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MyProfile
