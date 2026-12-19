
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getEmployeeById, updateEmployee } from '../api/employeeApi'

const emptyForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    jobTitle: '',
    salary: ''
}

function UpdateEmployee() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [form, setForm] = useState(emptyForm)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        async function loadEmployee() {
            try {
                const response = await getEmployeeById(id)
                const employee = response.data

                setForm({
                    firstName: employee.firstName || '',
                    lastName: employee.lastName || '',
                    email: employee.email || '',
                    phone: employee.phone || '',
                    department: employee.department || '',
                    jobTitle: employee.jobTitle || '',
                    salary: employee.salary ?? ''
                })
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load employee details.'
                )
            } finally {
                setLoading(false)
            }
        }

        loadEmployee()
    }, [id])

    function handleChange(event) {
        const { name, value } = event.target

        setForm(current => ({
            ...current,
            [name]: value
        }))

        setError('')
    }

    function validateForm() {
        if (
            !form.firstName.trim() ||
            !form.lastName.trim() ||
            !form.email.trim() ||
            !form.department ||
            !form.jobTitle.trim()
        ) {
            return 'Please fill in all required fields.'
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(form.email.trim())) {
            return 'Please enter a valid email address.'
        }

        if (form.phone && !/^\d{10}$/.test(form.phone.trim())) {
            return 'Phone number must contain exactly 10 digits.'
        }

        if (
            form.salary === '' ||
            !Number.isFinite(Number(form.salary)) ||
            Number(form.salary) < 0
        ) {
            return 'Please enter a valid salary (zero or greater).'
        }

        return ''
    }

    async function handleSubmit(event) {
        event.preventDefault()

        const validationError = validateForm()

        if (validationError) {
            setError(validationError)
            return
        }

        setSaving(true)
        setError('')

        try {
            await updateEmployee(id, {
                ...form,
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                jobTitle: form.jobTitle.trim(),
                salary: Number(form.salary)
            })

            navigate('/employees', {
                state: { notice: 'Employee updated successfully.' }
            })
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to update employee details.'
            )
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="container py-5">
                Loading employee details...
            </div>
        )
    }

    return (
        <div className="container py-5">
            <div className="mb-4">
                <p className="text-primary fw-semibold mb-1">
                    EMPLOYEE MANAGEMENT
                </p>
                <h2 className="fw-bold">Update Employee</h2>
                <p className="text-secondary">
                    Update employee information and monthly salary.
                </p>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4 p-md-5">

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="row g-4">

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    First Name *
                                </label>
                                <input
                                    className="form-control"
                                    name="firstName"
                                    value={form.firstName}
                                    onChange={handleChange}
                                    required
                                    maxLength="60"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Last Name *
                                </label>
                                <input
                                    className="form-control"
                                    name="lastName"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    required
                                    maxLength="60"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    maxLength="120"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    maxLength="10"
                                    placeholder="10-digit phone number"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Department *
                                </label>
                                <select
                                    className="form-select"
                                    name="department"
                                    value={form.department}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Department</option>
                                    <option value="Engineering">Engineering</option>
                                    <option value="Human Resources">Human Resources</option>
                                    <option value="Finance">Finance</option>
                                    <option value="Sales">Sales</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Operations">Operations</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Job Title *
                                </label>
                                <input
                                    className="form-control"
                                    name="jobTitle"
                                    value={form.jobTitle}
                                    onChange={handleChange}
                                    required
                                    maxLength="80"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Monthly Salary (₹) *
                                </label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="salary"
                                    value={form.salary}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    placeholder="Enter monthly salary"
                                    required
                                />
                            </div>

                            <div className="col-12 d-flex gap-2 mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary px-4"
                                    disabled={saving}
                                >
                                    {saving ? 'Updating...' : 'Save Changes'}
                                </button>

                                <Link
                                    to="/employees"
                                    className="btn btn-outline-secondary px-4"
                                >
                                    Cancel
                                </Link>
                            </div>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UpdateEmployee
