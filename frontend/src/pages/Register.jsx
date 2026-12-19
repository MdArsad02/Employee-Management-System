
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: '',
        jobTitle: '',
        password: '',
        confirmPassword: ''
    })

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData(current => ({
            ...current,
            [e.target.name]: e.target.value
        }))

        setError('')
    }

    const validateForm = () => {
        if (
            !formData.firstName.trim() ||
            !formData.lastName.trim() ||
            !formData.email.trim() ||
            !formData.department ||
            !formData.jobTitle.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            return 'Please fill in all required fields.'
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(formData.email.trim())) {
            return 'Please enter a valid email address.'
        }

        if (
            formData.phone &&
            !/^\d{10}$/.test(formData.phone.trim())
        ) {
            return 'Phone number must contain exactly 10 digits.'
        }

        if (formData.password.length < 8) {
            return 'Password must contain at least 8 characters.'
        }

        if (!/[A-Z]/.test(formData.password)) {
            return 'Password must contain at least one uppercase letter.'
        }

        if (!/[a-z]/.test(formData.password)) {
            return 'Password must contain at least one lowercase letter.'
        }

        if (!/[0-9]/.test(formData.password)) {
            return 'Password must contain at least one number.'
        }

        if (formData.password !== formData.confirmPassword) {
            return 'Password and Confirm Password do not match.'
        }

        return ''
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')

        const validationError = validateForm()

        if (validationError) {
            setError(validationError)
            return
        }

        setLoading(true)

        try {
            const { confirmPassword, ...registrationData } = formData

            const response = await fetch(
                'http://localhost:8080/api/auth/register',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        ...registrationData,
                        firstName: formData.firstName.trim(),
                        lastName: formData.lastName.trim(),
                        email: formData.email.trim(),
                        phone: formData.phone.trim(),
                        jobTitle: formData.jobTitle.trim()
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    'Registration failed. Please check your details.'
                )
            }

            setSuccess('Registration successful! Redirecting to login...')

            setTimeout(() => {
                navigate('/login')
            }, 1500)

        } catch (err) {
            setError(
                err instanceof TypeError
                    ? 'Unable to connect to server. Please try again.'
                    : err.message || 'Registration failed.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">

                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4 p-md-5">

                            <h2 className="text-center fw-bold text-primary">
                                Create Account
                            </h2>

                            <p className="text-center text-secondary mb-4">
                                Register as an employee
                            </p>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="alert alert-success">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            First Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            className="form-control"
                                            placeholder="First name"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            maxLength="60"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Last Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            className="form-control"
                                            placeholder="Last name"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            maxLength="60"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address *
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

                                <div className="mb-3">
                                    <label className="form-label">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="form-control"
                                        placeholder="10-digit phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        maxLength="10"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Department *
                                    </label>
                                    <select
                                        name="department"
                                        className="form-select"
                                        value={formData.department}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Department</option>
                                        <option value="IT">IT</option>
                                        <option value="HR">Human Resources</option>
                                        <option value="Finance">Finance</option>
                                        <option value="Sales">Sales</option>
                                        <option value="Marketing">Marketing</option>
                                        <option value="Operations">Operations</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Job Title *
                                    </label>
                                    <input
                                        type="text"
                                        name="jobTitle"
                                        className="form-control"
                                        placeholder="Enter your job title"
                                        value={formData.jobTitle}
                                        onChange={handleChange}
                                        maxLength="80"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Password *
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength="8"
                                        required
                                    />
                                    <small className="text-secondary">
                                        At least 8 characters, including uppercase,
                                        lowercase and a number.
                                    </small>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">
                                        Confirm Password *
                                    </label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        className="form-control"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading ? 'Registering...' : 'Register'}
                                </button>

                            </form>

                            <p className="text-center mt-4 mb-0">
                                Already have an account?{' '}
                                <Link to="/login">Login</Link>
                            </p>

                            <div className="text-center mt-3">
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

export default Register
