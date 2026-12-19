
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate()

    const [selectedRole, setSelectedRole] = useState('')
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        const email = formData.email.trim()
        const password = formData.password

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(email)) {
            setError('Please enter a valid email address.')
            return
        }

        if (password.length < 6) {
            setError('Password must contain at least 6 characters.')
            return
        }

        setLoading(true)

        try {
            const response = await fetch(
                'http://localhost:8080/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    'Invalid email or password.'
                )
            }

            if (data.role !== selectedRole) {
                throw new Error(
                    `This account is not registered as ${selectedRole}. Please select the correct login type.`
                )
            }

            if (!data.token) {
                throw new Error('Invalid login response from server.')
            }

            localStorage.setItem('token', data.token)

            localStorage.setItem('user', JSON.stringify({
                id: data.id,
                fullName: data.fullName,
                email: data.email,
                role: data.role
            }))

            if (data.role === 'ADMIN') {
                navigate('/admin', { replace: true })
            } else {
                navigate('/dashboard', { replace: true })
            }

        } catch (err) {
            setError(
                err instanceof TypeError
                    ? 'Unable to connect to server. Please try again.'
                    : err.message || 'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-6">

                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4 p-md-5">

                            {!selectedRole ? (
                                <>
                                    <h2 className="text-center fw-bold text-primary">
                                        Welcome to EMS Portal
                                    </h2>

                                    <p className="text-center text-secondary mb-4">
                                        Please select your login type
                                    </p>

                                    <div className="row g-3">

                                        <div className="col-12 col-md-6">
                                            <button
                                                type="button"
                                                className="btn btn-outline-primary w-100 p-4 h-100"
                                                onClick={() => {
                                                    setSelectedRole('EMPLOYEE')
                                                    setError('')
                                                }}
                                            >
                                                <div className="fs-1 mb-2">👤</div>
                                                <h5 className="fw-bold">
                                                    Employee Login
                                                </h5>
                                                <small>
                                                    Login to your employee account
                                                </small>
                                            </button>
                                        </div>

                                        <div className="col-12 col-md-6">
                                            <button
                                                type="button"
                                                className="btn btn-outline-primary w-100 p-4 h-100"
                                                onClick={() => {
                                                    setSelectedRole('ADMIN')
                                                    setError('')
                                                }}
                                            >
                                                <div className="fs-1 mb-2">🛡️</div>
                                                <h5 className="fw-bold">
                                                    Admin Login
                                                </h5>
                                                <small>
                                                    Login to the administration portal
                                                </small>
                                            </button>
                                        </div>

                                    </div>
                                </>
                            ) : (
                                <>
                                    <h2 className="text-center fw-bold text-primary">
                                        {selectedRole === 'ADMIN'
                                            ? 'Admin Login'
                                            : 'Employee Login'}
                                    </h2>

                                    <p className="text-center text-secondary mb-4">
                                        Enter your account credentials
                                    </p>

                                    {error && (
                                        <div className="alert alert-danger">
                                            {error}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit}>

                                        <div className="mb-3">
                                            <label className="form-label">
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                maxLength="120"
                                                required
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label">
                                                Password
                                            </label>

                                            <input
                                                type="password"
                                                name="password"
                                                className="form-control"
                                                placeholder="Enter your password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-primary w-100"
                                            disabled={loading}
                                        >
                                            {loading ? 'Logging in...' : 'Login'}
                                        </button>

                                    </form>

                                    <button
                                        type="button"
                                        className="btn btn-link w-100 mt-3 text-decoration-none"
                                        disabled={loading}
                                        onClick={() => {
                                            setSelectedRole('')
                                            setError('')
                                            setFormData({
                                                email: '',
                                                password: ''
                                            })
                                        }}
                                    >
                                        ← Change Login Type
                                    </button>

                                    {selectedRole === 'EMPLOYEE' && (
                                        <p className="text-center mt-3 mb-0">
                                            Don't have an account?{' '}
                                            <Link to="/register">
                                                Register
                                            </Link>
                                        </p>
                                    )}
                                </>
                            )}

                            <div className="text-center mt-4">
                                <Link to="/" className="text-secondary">
                                    Back to Home
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login
