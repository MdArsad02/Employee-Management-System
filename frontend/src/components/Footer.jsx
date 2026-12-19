
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer
            className="mt-auto text-white"
            style={{ backgroundColor: '#5B9BD5' }}
        >
            <div className="container py-5">

                <div className="row g-4">

                    {/* About */}
                    <div className="col-12 col-md-4">
                        <h4 className="fw-bold mb-3">
                            🏢 EMS Portal
                        </h4>

                        <p className="mb-0">
                            Employee Management System helps organizations
                            manage employee information and attendance
                            securely and efficiently.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-6 col-md-4">
                        <h5 className="fw-bold mb-3">
                            Quick Links
                        </h5>

                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/" className="text-white text-decoration-none">
                                    Home
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/login" className="text-white text-decoration-none">
                                    Login
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/register" className="text-white text-decoration-none">
                                    Register
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-6 col-md-4">
                        <h5 className="fw-bold mb-3">
                            Contact
                        </h5>

                        <p className="mb-2">
                            Employee Support Portal
                        </p>

                        <p className="mb-0">
                            Email: support@emsportal.com
                        </p>
                    </div>

                </div>

                <hr className="border-white opacity-50 my-4" />

                <div className="text-center">
                    <small>
                        © {new Date().getFullYear()} EMS Portal.
                        All Rights Reserved.
                    </small>
                </div>

            </div>
        </footer>
    )
}

export default Footer
