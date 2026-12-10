import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import cuppingImage from "../assets/Cupping.jpeg";
import acupunctureImage from "../assets/Acupuncture.jpeg";
import guaShaImage from "../assets/GuaSha.jpeg";
import herbalMedicineImage from "../assets/HerbalMedicine.jpeg";
import moxibustionImage from "../assets/Moxibustion.jpeg";
import tuiNaImage from "../assets/TuiNa.jpeg";

const features = [
    { id: 1, title: "Cupping", image: cuppingImage },
    { id: 2, title: "Acupuncture", image: acupunctureImage },
    { id: 3, title: "Gua Sha", image: guaShaImage },
    { id: 4, title: "Herbal Medicine", image: herbalMedicineImage },
    { id: 5, title: "Moxibustion", image: moxibustionImage },
    { id: 6, title: "Tuina", image: tuiNaImage }
];

const FeaturesComponent = () => {
    return (
        <div className="py-5 bg-white">
            <Container>
                <Row className="justify-content-center g-4">
                    {features.map((feature) => (
                        <Col xs={6} md={4} lg={2} key={feature.id}>
                            <Card className="feature-card h-100 border-0 shadow-sm text-center">
                                <Card.Body className="d-flex flex-column align-items-center justify-content-center p-3">
                                    <div className="feature-icon mb-3">
                                        <img
                                            src={feature.image}
                                            alt=""
                                            className="w-100 h-100"
                                        />
                                    </div>
                                    <Card.Title className="feature-title mb-0">
                                        {feature.title}
                                    </Card.Title>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default FeaturesComponent;