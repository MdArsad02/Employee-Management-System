
import { Link } from 'react-router-dom'

function Contact() {
    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">Contact Us</h1>
                <p className="text-secondary">
                    Have questions about EMS Portal? We'd be happy to hear from you.
                </p>
            </div>

            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4 p-md-5">
                            <div className="text-center mb-4">
                                <div className="fs-1">📩</div>
                                <h4 className="fw-bold">Get in Touch</h4>
                                <p className="text-secondary">
                                    Contact our support team for assistance.
                                </p>
                            </div>

                            <div className="mb-4">
                                <h6 className="fw-bold text-primary">
                                    Email Support
                                </h6>
                                <a href="mailto:support@emsportal.com">
                                    support@emsportal.com
                                </a>
                                <p className="text-secondary small mt-1">

                                </p>
                            </div>

                            <div className="mb-4">
                                <h6 className="fw-bold text-primary">
                                    Platform
                                </h6>
                                <p className="text-secondary mb-0">
                                    Employee Management System (EMS Portal)
                                </p>
                            </div>

                            <div className="text-center">
                                <Link to="/" className="btn btn-outline-primary px-4">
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

export default Contact
