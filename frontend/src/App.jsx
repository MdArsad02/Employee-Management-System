
import { Link, Navigate, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import ViewEmployees from './pages/ViewEmployees'
import AddEmployee from './pages/AddEmployee'
import UpdateEmployee from './pages/UpdateEmployee'
import AdminHome from './pages/AdminHome'
import EmployeeHome from './pages/EmployeeHome'
import MyProfile from './pages/MyProfile'
import MyAttendance from './pages/MyAttendance'
import AdminAttendance from './pages/AdminAttendance'

// Redirect users according to login status and role
function HomeRedirect() {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token || !user) {
        return <Home />
    }

    if (user.role === 'ADMIN') {
        return <Navigate to="/admin" replace />
    }

    if (user.role === 'EMPLOYEE') {
        return <Navigate to="/dashboard" replace />
    }

    return <Home />
}

// Protect dashboard and management pages
function ProtectedRoute({ role, children }) {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token || !user) {
        return <Navigate to="/login" replace />
    }

    if (user.role !== role) {
        return (
            <Navigate
                to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                replace
            />
        )
    }

    return children
}

function App() {
    return (
        <div className="app-shell">
            <Navbar />

            <main className="flex-grow-1">
                <Routes>
                    {/* Public Pages */}
                    <Route path="/" element={<HomeRedirect />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* Authentication */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Admin Dashboard */}
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminHome />
                            </ProtectedRoute>
                        }
                    />

                    {/* Employee Dashboard */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute role="EMPLOYEE">
                                <EmployeeHome />
                            </ProtectedRoute>
                        }
                    />

                    {/* Employee Profile */}
                    <Route
                        path="/my-profile"
                        element={
                            <ProtectedRoute role="EMPLOYEE">
                                <MyProfile />
                            </ProtectedRoute>
                        }
                    />

                    {/* Employee Attendance */}
                    <Route
                        path="/my-attendance"
                        element={
                            <ProtectedRoute role="EMPLOYEE">
                                <MyAttendance />
                            </ProtectedRoute>
                        }
                    />

                    {/* Admin Employee Management */}
                    <Route
                        path="/employees"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <ViewEmployees />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/employees/add"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AddEmployee />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/employees/edit/:id"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <UpdateEmployee />
                            </ProtectedRoute>
                        }
                    />

                    {/* Admin Attendance Management */}
                    <Route
                        path="/attendance"
                        element={
                            <ProtectedRoute role="ADMIN">
                                <AdminAttendance />
                            </ProtectedRoute>
                        }
                    />

                    {/* 404 Page */}
                    <Route
                        path="*"
                        element={
                            <div className="container py-5 text-center">
                                <h2>404 - Page Not Found</h2>
                                <Link to="/" className="btn btn-primary mt-3">
                                    Go Home
                                </Link>
                            </div>
                        }
                    />
                </Routes>
            </main>

            <Footer />
        </div>
    )
}

export default App
