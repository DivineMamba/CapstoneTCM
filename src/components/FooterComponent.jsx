// lets start Fotar Making Now
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const FooterComponent = () => {
    return (
        <footer id="contact" className="text-white py-5 mt-auto footer-small" style={{ backgroundColor: "#372549" }}>
            <Container>
                <Row className="gy-4">
                    <Col lg={3}>
                        <div className="mb-3">
                            {/* <h3 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                <img src="img/logo-new.svg" alt="" className="img-fluid" />
                            </h3> */}
                            <h5 className="fw-bold mb-4">Review your Health Today</h5>
                            {/* <p>
                                We look at your health from two perspectives, Western and Chinese medicine, and work with you towards steadier energy, better sleep, a clearer mind and a stronger body, at any age.
                            </p> */}
                            <div className="d-flex gap-3">
                            {/* <Button variant="outline-light rounded-pill btn-sm" size="lg">Book Appointment
                            </Button> */}
                            <Button variant="outline-light btn-sm col-8" size="lg">Book Appointment
                            </Button>
                        </div>
                        </div>
                    </Col>
                    <Col lg={3}>
                        <h5 className="fw-bold mb-4">Follow US</h5>
                        {/* <ul>
                            <li><a href="" className="text-decoration-none text-white d-inline-block mb-2">Home</a></li>
                            <li><a href="" className="text-decoration-none text-white d-inline-block mb-2">About Us</a></li>
                            <li><a href="" className="text-decoration-none text-white d-inline-block mb-2">Our Service</a></li>
                            <li><a href="" className="text-decoration-none text-white d-inline-block mb-2">Blogs</a></li>
                            <li><a href="" className="text-decoration-none text-white d-inline-block mb-2">Testimonials</a></li>
                        </ul> */}

                    <ul className="list-unstyled d-flex gap-2">
  <li>
    <a href="https://youtube.com" className="btn btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} aria-label="YouTube">
      <i className="bi bi-youtube"></i>
    </a>
  </li>
  <li>
    <a href="https://facebook.com" className="btn btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} aria-label="Facebook">
      <i className="bi bi-facebook"></i>
    </a>
  </li>
  <li>
    <a href="https://tiktok.com" className="btn btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} aria-label="TikTok">
      <i className="bi bi-tiktok"></i>
    </a>
  </li>
  <li>
    <a href="https://instagram.com" className="btn btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} aria-label="Instagram">
      <i className="bi bi-instagram"></i>
    </a>
  </li>
  <li>
    <a href="https://twitter.com" className="btn btn-outline-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} aria-label="Twitter">
      <i className="bi bi-twitter-x"></i>
    </a>
  </li>
</ul>














                    </Col>
                    <Col lg={3}>
                        <h5 className="fw-bold mb-4">Visit Us</h5>
                        <p className="mb-3">9 Woodlands Ave 9</p>
                        <p className="mb-0">Monday–Friday: 10.30am – 8pm</p>
                        <p className="mb-0">Saturday: 10.30am – 3pm</p>
                        <p className="mb-3">Closed: Sunday & Public Holidays</p>
                        <p className="mb-1">Call us: 6789 0123</p>
                        <p className="mb-0">Email us: info@harmonytcm.com</p>
                            
                    </Col>
                    <Col lg={3}>
                        <h5 className="fw-bold mb-4">Our Location</h5>
                        <div className="bg-white rounded shadow-sm p-1">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.550750530808!2d103.78140371850678!3d1.4443036629683963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da13285da181c9%3A0xe7d15e080ddbea0d!2sRepublic%20Polytechnic%20Library!5e0!3m2!1sen!2ssg!4v1795918725786!5m2!1sen!2ssg"
                                width="100%"
                                height="180"
                                style={{ border: 0, borderRadius: '6px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin">
                            </iframe>
                        </div>
                    </Col>
                </Row>
                <hr className="border-secondary opacity-25" />
                <div className="text-white text-center text-secondary small">
                    Copyright @2026 Harmony TCM
                </div>
            </Container>
        </footer>
    );
};

export default FooterComponent;