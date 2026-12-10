import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const testimonials = [
    {
        id: 1,
        name: "Sarah L.",
        role: "Acupuncture & Tuina Patient",
        // image: "./img/Coursed-icon.jpg",
        rating: 5,
        text: "I came in after dealing with chronic lower back pain for nearly two years. Nothing seemed to provide lasting relief until I started acupuncture and tuina sessions here. Within a few weeks, my mobility improved drastically."
    },
    {
        id: 2,
        name: "Marcus T.",
        role: "Herbal Therapy Patient",
        // image: "./img/Coursed-icon.jpg",
        rating: 5,
        text: "The customized herbal granules were simple to take, and within a month, my energy levels skyrocketed and my digestion completely settled. It’s rare to find practitioners who listen with this much care and patience."
    },
    {
        id: 3,
        name: "Priya K.",
        role: "Cupping & Wellness Patient",
        // image: "./img/Coursed-icon.jpg",
        rating: 5,
        text: "My go-to sanctuary for stress relief and recovery! Between the cupping therapy and acupuncture, my neck tension melts away every single visit. I always walk out feeling lighter and balanced."
    }
];

const TestimonialComponent = () => {
    return (
        <div className="py-5" style={{ backgroundColor: "#faf8f0" }}>
            <Container>
                <div className="heading text-center mb-5">
                    <h6 style={{ color: "#adb5bd" }}>Testimonials</h6>
                    <h2 className="display-5 fw-bold">
                        What Our Clients <span className="text-blue">Say</span>
                    </h2>
                    <p>
                        Hear from patients who have experienced holistic healing and wellness at our clinic.
                    </p>
                </div>
                <Row className="justify-content-center">
                    {testimonials.map((testimonial) => (
                        <Col md={4} className="mb-4" key={testimonial.id}>
                            <Card className="h-100 border-0 p-4 shadow-sm">
                                <Card.Body className="d-flex flex-column">
                                    <div className="text-warning mb-3">
                                        {"★".repeat(testimonial.rating)}
                                    </div>
                                    <Card.Text className="text-muted mb-4 fst-italic">
                                        "{testimonial.text}"
                                    </Card.Text>
                                    <div className="d-flex align-items-center mt-auto">
                                        {/* <img
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            className="rounded-circle me-3"
                                            width="50"
                                            height="50"
                                        /> */}
                                        <div>
                                            <h6 className="fw-bold mb-0">{testimonial.name}</h6>
                                            <small className="text-muted">{testimonial.role}</small>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default TestimonialComponent;
