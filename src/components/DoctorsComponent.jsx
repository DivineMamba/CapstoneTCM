// lets code this now
import { Container, Row, Col, Card } from "react-bootstrap";

// Import doctor images from src/assets
import sarahImg from '../assets/Sarah.png';
import michaelImg from '../assets/Michael.png';
import emilyImg from '../assets/Emily.png';

// Doctor data - Using imported images from src/assets
const doctors = [
    {
        id: 1,
        name: 'Dr. Sarah Chen',
        qualification: 'PhD (Acupuncture), BTCM\nAHPRA CMR0001712237',
        expertise: 'Pain Management, Fertility Support, Chronic Conditions',
        image: sarahImg
    },
    {
        id: 2,
        name: 'Dr. Michael Tan',
        qualification: 'PhD (Chinese Medicine), BTCM\nAHPRA CMR0001712238',
        expertise: 'Acupuncture, Herbal Medicine, Sports Injuries',
        image: michaelImg
    },
    {
        id: 3,
        name: 'Dr. Emily Wong',
        qualification: 'PhD (Acupuncture), BTCM\nAHPRA CMR0001712239',
        expertise: 'Women\'s Health, Stress Relief, Digestive Disorders',
        image: emilyImg
    }
];

const DoctorsComponent = () => {
    return (
        <div className="py-5" style={{ backgroundColor: "#f3f1e9" }}>
            <Container>
                <div className="heading text-center mb-5">
                    <h6 style={{ color: "#adb5bd" }}>Our Doctors</h6>
                    <h2 className="display-5 fw-bold">
                        Meet Our <span className="text-warning">Expert Practitioners</span>
                    </h2>
                    <p className="text-muted mt-3">
                        Our experienced TCM physicians combine ancient wisdom with modern expertise to provide personalized care.
                    </p>
                </div>

                <Row className="g-4 justify-content-center">
                    {doctors.map((doctor) => (
                        <Col md={3} key={doctor.id}>
                            <Card className="h-100 shadow-sm border-0 doctor-card">
                                <Card.Img
                                    variant="top"
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="doctor-image"
                                    style={{
                                        height: '320px',
                                        objectFit: 'cover',
                                        objectPosition: 'top center'  // Focus on top of image (faces)
                                    }}
                                />
                                <Card.Body className="d-flex flex-column text-center px-3 py-3">
                                    <Card.Title className="fw-bold fs-5 mb-2">{doctor.name}</Card.Title>
                                    <Card.Text className="text-muted small mb-1" style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                                        {doctor.qualification}
                                    </Card.Text>
                                    <Card.Text className="text-dark small" style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                                        {doctor.expertise}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default DoctorsComponent;