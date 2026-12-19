
import { Link } from 'react-router-dom'

function About() {
    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">About EMS Portal</h1>
                <p className="text-secondary">
                    Making employee management simple, organized and secure.
                </p>
            </div>

            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4 p-md-5">
                    <h3 className="fw-bold text-primary mb-3">
                        Who We Are
                    </h3>
                    <p className="text-secondary">
                        EMS Portal is an Employee Management System designed
                        to help organizations manage employee information,
                        salaries and attendance in one centralized platform.
                    </p>
                    <p className="text-secondary mb-0">
                        Our goal is to simplify everyday employee management
                        through an easy-to-use and secure application.
                    </p>
                </div>
            </div>

            <h3 className="fw-bold text-center mb-4">Our Features</h3>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h5 className="text-primary fw-bold">
                                Employee Management
                            </h5>
                            <p className="text-secondary mb-0">
                                Manage employee records, personal details,
                                departments and job information.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h5 className="text-primary fw-bold">
                                Salary Management
                            </h5>
                            <p className="text-secondary mb-0">
                                Allow administrators to assign and update
                                employee salary information securely.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h5 className="text-primary fw-bold">
                                Attendance Management
                            </h5>
                            <p className="text-secondary mb-0">
                                Maintain attendance records and let employees
                                view their own attendance information.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center mt-5">
                <h4 className="fw-bold">Want to know more?</h4>
                <Link to="/contact" className="btn btn-primary mt-2 px-4">
                    Contact Us
                </Link>
            </div>
        </div>
    )
}

export default About
