
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import employeeApi from '../api/employeeApi'

function ViewEmployees() {
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [deletingId, setDeletingId] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        fetchEmployees()
    }, [])

    const fetchEmployees = async () => {
        try {
            const response = await employeeApi.get('/employees')
            setEmployees(response.data)
            setError('')
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load employee records.'
            )
        } finally {
            setLoading(false)
        }
    }

    const formatEmployeeId = (id) =>
        `EMP${String(id).padStart(3, '0')}`

    const handleDelete = async (id, name) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${name}?`
        )

        if (!confirmed) return

        try {
            setDeletingId(id)
            setError('')
            setMessage('')

            await employeeApi.delete(`/employees/${id}`)

            setEmployees((previousEmployees) =>
                previousEmployees.filter(
                    (employee) => employee.id !== id
                )
            )

            setMessage('Employee deleted successfully.')
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to delete employee. Please try again.'
            )
        } finally {
            setDeletingId(null)
        }
    }

    const filteredEmployees = employees.filter((employee) => {
        const search = searchTerm.toLowerCase().trim()

        return (
            formatEmployeeId(employee.id).toLowerCase().includes(search) ||
            `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(search) ||
            employee.email.toLowerCase().includes(search) ||
            employee.department.toLowerCase().includes(search)
        )
    })

    return (
        <div className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-primary">
                    View All Employees
                </h2>

                <Link to="/employees/add" className="btn btn-primary">
                    + Add Employee
                </Link>
            </div>

            {/* Search Bar */}
            <div className="mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by ID, name, email or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading && <p>Loading employees...</p>}

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {message && (
                <div className="alert alert-success">{message}</div>
            )}

            {!loading && !error && employees.length === 0 && (
                <div className="alert alert-info">
                    No employee records found.
                </div>
            )}

            {!loading && filteredEmployees.length > 0 && (
                <div className="table-responsive shadow-sm rounded">
                    <table className="table table-hover table-bordered align-middle mb-0">

                        <thead className="table-primary">
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredEmployees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{formatEmployeeId(employee.id)}</td>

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

                                <td>
                                    <div className="d-flex gap-2">
                                        <Link
                                            to={`/employees/edit/${employee.id}`}
                                            className="btn btn-sm btn-outline-primary"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() =>
                                                handleDelete(
                                                    employee.id,
                                                    `${employee.firstName} ${employee.lastName}`
                                                )
                                            }
                                            disabled={deletingId === employee.id}
                                        >
                                            {deletingId === employee.id
                                                ? 'Deleting...'
                                                : 'Delete'}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>

                    </table>
                </div>
            )}

            {!loading && employees.length > 0 && filteredEmployees.length === 0 && (
                <div className="alert alert-warning mt-3">
                    No matching employees found.
                </div>
            )}

        </div>
    )
}

export default ViewEmployees
