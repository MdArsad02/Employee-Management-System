
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/')
    }

    return (
        <nav
            className="navbar navbar-expand-lg shadow-sm sticky-top"
            style={{
                background: 'linear-gradient(90deg, #2563A6, #5B9BD5)',
                minHeight: '76px'
            }}
        >
            <div className="container">

                {/* Professional EMS Logo */}
                <Link
                    className="navbar-brand d-flex align-items-center gap-2"
                    to="/"
                >
                    <div
                        className="d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                        style={{
                            width: '46px',
                            height: '46px',
                            backgroundColor: '#ffffff'
                        }}
                    >
                        <svg
                            width="34"
                            height="34"
                            viewBox="0 0 40 40"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect
                                x="5"
                                y="5"
                                width="30"
                                height="30"
                                rx="6"
                                fill="#2563A6"
                            />
                            <path
                                d="M12 13H28M12 20H28M12 27H21"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                            <circle cx="29" cy="27" r="4" fill="#8ED1FC" />
                        </svg>
                    </div>

                    <div className="d-flex flex-column">
                        <span
                            className="fw-bold text-white"
                            style={{
                                fontSize: '21px',
                                letterSpacing: '1px',
                                lineHeight: '1.2'
                            }}
                        >
                            EMS PORTAL
                        </span>
                        <span
                            className="text-white"
                            style={{
                                fontSize: '10px',
                                letterSpacing: '1.5px',
                                opacity: 0.9
                            }}
                        >
                            EMPLOYEE MANAGEMENT SYSTEM
                        </span>
                    </div>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    className="navbar-toggler bg-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#emsNavbar"
                    aria-controls="emsNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div className="collapse navbar-collapse" id="emsNavbar">
                    <div className="navbar-nav ms-auto align-items-lg-center">

                        <Link className="nav-link text-white fw-semibold px-3" to="/">
                            Home
                        </Link>

                        <Link className="nav-link text-white fw-semibold px-3" to="/about">
                            About
                        </Link>

                        <Link className="nav-link text-white fw-semibold px-3" to="/contact">
                            Contact
                        </Link>

                        {!token ? (
                            <>
                                <Link
                                    className="nav-link text-white fw-semibold px-3"
                                    to="/login"
                                >
                                    Login
                                </Link>

                                <Link
                                    className="btn btn-light text-primary fw-bold ms-lg-2 mt-2 mt-lg-0 px-4"
                                    to="/register"
                                >
                                    Register
                                </Link>
                            </>
                        ) : (
                            <>
                                <span className="nav-link text-white fw-semibold px-3">
                                    {user?.fullName || 'User'}
                                </span>

                                {user?.role === 'ADMIN' && (
                                    <Link
                                        className="nav-link text-white fw-semibold px-3"
                                        to="/employees"
                                    >
                                        Manage Employees
                                    </Link>
                                )}

                                {user?.role === 'EMPLOYEE' && (
                                    <Link
                                        className="nav-link text-white fw-semibold px-3"
                                        to="/dashboard"
                                    >
                                        My Dashboard
                                    </Link>
                                )}

                                <button
                                    className="btn btn-light text-danger fw-bold ms-lg-2 mt-2 mt-lg-0 px-4"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
