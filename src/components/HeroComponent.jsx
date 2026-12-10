import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import heroImage from '../assets/hero.png';

const HeroComponent = () => {
    return (
        <div
            className="d-flex align-items-center text-white"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '700px'
            }}
        >
            <Container>
                <Row className="align-items-center">
                    <Col lg="7" className="mb-4 mb-lg-0">
                        <h1 className="display-5 fw-bold mb-3 text-white">
                            Restore your inner balance <span className="text-warning"> through ancient wisdom </span>
                        </h1>
                        <p className="mb-4">
                            Our goal is to enhance the natural healing ability within your body in order to restore function and improve vitality.
                        </p>
                        <div className="d-flex gap-3">
                            <Button variant="primary btn-sm col-4">
                                Book Appointment <i className="fas fa-arrow-right ms-2"></i>
                            </Button>
                            {/* <Button variant="primary rounded-pill btn-sm" size="lg">
                                Book Appointment <i className="fas fa-arrow-right ms-2"></i>
                            </Button> */}

                            {/* <Button variant="outline-light rounded-pill" size="lg">
                                Join For Free
                            </Button> */}
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default HeroComponent;