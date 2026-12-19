
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div style={{ backgroundColor: '#f5f9ff' }}>

            {/* Hero Section */}
            <section
                className="py-5"
                style={{
                    background: 'linear-gradient(135deg, #eaf4ff 0%, #d5eaff 55%, #c4e1ff 100%)',
                    minHeight: '520px'
                }}
            >
                <div className="container py-lg-5">
                    <div className="row align-items-center g-5">

                        {/* Left Content */}
                        <div className="col-lg-6">

                            <span
                                className="badge rounded-pill px-3 py-2 mb-3"
                                style={{
                                    backgroundColor: '#d0e7ff',
                                    color: '#1762a5'
                                }}
                            >
                                SMART WORKPLACE MANAGEMENT
                            </span>

                            <h1
                                className="fw-bold display-4 mb-4"
                                style={{ color: '#17365d', lineHeight: '1.2' }}
                            >
                                Manage Your
                                <span className="d-block text-primary">
                                    Employees
                                </span>
                                With Confidence.
                            </h1>

                            <p
                                className="fs-5 mb-4"
                                style={{ color: '#536b85', maxWidth: '540px' }}
                            >
                                A simple and secure platform to manage employee
                                records, monitor attendance and organize your
                                workplace efficiently.
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <Link
                                    to="/login"
                                    className="btn btn-primary btn-lg px-4 shadow-sm"
                                >
                                    Get Started →
                                </Link>

                                <Link
                                    to="/register"
                                    className="btn btn-outline-primary btn-lg px-4"
                                >
                                    Create Account
                                </Link>
                            </div>

                            <div className="d-flex flex-wrap gap-4 mt-4">
                                <div>
                                    <span className="text-primary fw-bold">✓</span>
                                    <span className="text-secondary ms-2">
                                        Secure Access
                                    </span>
                                </div>

                                <div>
                                    <span className="text-primary fw-bold">✓</span>
                                    <span className="text-secondary ms-2">
                                        Easy Management
                                    </span>
                                </div>
                            </div>

                        </div>

                        {/* Right Dashboard Preview */}
                        <div className="col-lg-6">
                            <div
                                className="bg-white rounded-4 shadow-lg p-4 mx-auto"
                                style={{
                                    maxWidth: '490px',
                                    border: '1px solid #e0edfa'
                                }}
                            >
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <div>
                                        <h5 className="fw-bold mb-1"
                                            style={{ color: '#17365d' }}>
                                            EMS Dashboard
                                        </h5>
                                        <small className="text-secondary">
                                            Workplace overview
                                        </small>
                                    </div>

                                    <span
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: '42px',
                                            height: '42px',
                                            backgroundColor: '#e6f2ff',
                                            fontSize: '21px'
                                        }}
                                    >
                                        🏢
                                    </span>
                                </div>

                                <div className="row g-3 mb-4">

                                    <div className="col-6">
                                        <div
                                            className="rounded-3 p-3 h-100"
                                            style={{ backgroundColor: '#edf5ff' }}
                                        >
                                            <div className="fs-4 mb-2">👥</div>
                                            <h3 className="fw-bold text-primary mb-0">
                                                120+
                                            </h3>
                                            <small className="text-secondary">
                                                Employees
                                            </small>
                                        </div>
                                    </div>

                                    <div className="col-6">
                                        <div
                                            className="rounded-3 p-3 h-100"
                                            style={{ backgroundColor: '#eaf8f1' }}
                                        >
                                            <div className="fs-4 mb-2">📅</div>
                                            <h3 className="fw-bold text-success mb-0">
                                                95%
                                            </h3>
                                            <small className="text-secondary">
                                                Attendance
                                            </small>
                                        </div>
                                    </div>

                                </div>

                                <h6 className="fw-bold mb-3"
                                    style={{ color: '#17365d' }}>
                                    Management Features
                                </h6>

                                {[
                                    ['👤', 'Employee Records', 'Manage employee details'],
                                    ['📊', 'Attendance Tracking', 'Monitor daily attendance'],
                                    ['🔒', 'Secure Dashboard', 'Role-based access']
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="d-flex align-items-center gap-3 p-3 mb-2 rounded-3"
                                        style={{ backgroundColor: '#f7faff' }}
                                    >
                                        <div
                                            className="rounded-3 d-flex align-items-center justify-content-center"
                                            style={{
                                                width: '43px',
                                                height: '43px',
                                                backgroundColor: '#e3efff',
                                                fontSize: '20px'
                                            }}
                                        >
                                            {item[0]}
                                        </div>

                                        <div>
                                            <div className="fw-semibold"
                                                 style={{ color: '#17365d' }}>
                                                {item[1]}
                                            </div>
                                            <small className="text-secondary">
                                                {item[2]}
                                            </small>
                                        </div>

                                        <span className="ms-auto text-primary">
                                            ✓
                                        </span>
                                    </div>
                                ))}

                                <div className="text-center mt-3">
                                    <small className="text-secondary">
                                        One platform. Better workplace management.
                                    </small>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container py-5" id="about">

                <div className="text-center mb-5">
                    <span className="text-primary fw-semibold">
                        OUR FEATURES
                    </span>

                    <h2 className="fw-bold mt-2"
                        style={{ color: '#17365d' }}>
                        Everything You Need in One Place
                    </h2>

                    <p className="text-secondary">
                        Simplify your daily employee management activities.
                    </p>
                </div>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body">
                                <div className="fs-1 mb-3">👥</div>
                                <h5 className="fw-bold text-primary">
                                    Employee Management
                                </h5>
                                <p className="text-secondary mb-0">
                                    Organize employee profiles, departments
                                    and professional information in one place.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body">
                                <div className="fs-1 mb-3">📅</div>
                                <h5 className="fw-bold text-primary">
                                    Attendance Management
                                </h5>
                                <p className="text-secondary mb-0">
                                    Maintain attendance records and track
                                    employee working days efficiently.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body">
                                <div className="fs-1 mb-3">🔐</div>
                                <h5 className="fw-bold text-primary">
                                    Secure Access
                                </h5>
                                <p className="text-secondary mb-0">
                                    Separate administrator and employee
                                    access with secure authentication.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Contact Section */}
            <section
                id="contact"
                className="container pb-5"
            >
                <div
                    className="rounded-4 p-4 p-md-5 text-center text-white"
                    style={{
                        background: 'linear-gradient(120deg, #367fc1, #5B9BD5)'
                    }}
                >
                    <h2 className="fw-bold">
                        Ready to Get Started?
                    </h2>

                    <p className="mb-4">
                        Login to your EMS account and manage your workplace
                        with ease.
                    </p>

                    <Link to="/login" className="btn btn-light text-primary fw-bold px-4">
                        Login Now →
                    </Link>
                </div>
            </section>

        </div>
    )
}

export default Home
