import { Container, Row, Col } from "react-bootstrap";
import aboutImg from "../assets/about.png";

const AboutComponent = () => {
    return (
        <div className="py-5" style={{ backgroundColor: "#faf8f0" }}>
            <Container>
                <Row>
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <div className="rounded text-center text-muted p-5">
                            <img src={aboutImg} alt="About Harmony Medical Hall" className="rounded w-100" />
                        </div>
                    </Col>
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <div className="heading">
                            <h6 style={{ color: "#adb5bd" }}>About Us</h6>

                            {/* <span className="badge bg-primary text-blue rounded-pill mb-3">About Us</span> */}
                            <h2 className="display-5 fw-bold mb-4">
                                Restoring harmony between<span className="text-success"> body, mind, and life</span>
                            </h2>
                            <p>
                                Ongoing stress, disrupted sleep, skin concerns, chronic pain, low energy, stubborn weight, or menopausal changes—when your body and mind remain on high alert for too long, subtle signals can gradually develop into deeper health issues.
                            </p>
                            <div className="mb-3"></div>
                            <p>
                                At Harmony Medical Hall, our practitioners bring over 60 years of combined clinical experience, bridging Eastern wisdom and modern diagnostics to care for your health holistically. 
                                <div className="mb-3"></div>
                                Modern Medical Insight: Thorough check-ups and lab diagnostics give you clear answers, supported by tailored medical care and actionable lifestyle adjustments.
                                <div className="mb-3"></div>
                                Traditional Chinese Medicine: Targeted acupuncture and time-tested herbal formulas stimulate your body’s natural healing to restore harmony from within.
                            </p>
                            {/* <Button variant="primary rounded-pill">
                                Read More
                            </Button> */}
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AboutComponent;