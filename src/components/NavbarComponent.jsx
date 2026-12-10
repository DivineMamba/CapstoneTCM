import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import TCMlogo from '../assets/logo.png';

const NavbarComponent = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleSectionClick = (e, sectionId) => {
        e.preventDefault();

        if (location.pathname !== "/") {
            navigate("/");
            setTimeout(() => {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
            }, 100);
        } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <Navbar bg="light" variant="light" expand="lg" className="sticky-top py-1 shadow-sm navbar-translucent">
            <Container>
                <Navbar.Brand
                    as={Link}
                    to="/"
                    className="d-flex align-items-center gap-2 text-decoration-none"
                >
                    <img
                        src={TCMlogo}
                        alt="Logo"
                        className="rounded-circle"
                        style={{
                            width: "35px",
                            height: "35px",
                            objectFit: "cover",
                        }}
                    />
                    <div className="d-flex flex-column lh-1">
        {/* <span className="fw-bold text-primary" style={{ fontSize: "18px" }}> */}
        <span className="fw-bold text-red-800 fs-5">
            Harmony Medical Hall
        </span>
        <span className="text-muted" style={{ fontSize: "12px" }}>
            Traditional Chinese Medicine
        </span>
    </div>
</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="m-auto">
                        <Nav.Link
                            href="#home"
                            onClick={(e) => handleSectionClick(e, "home")}
                            className="mx-2 text-black"
                        >
                            Home
                        </Nav.Link>
                        <Nav.Link
                            href="#about"
                            onClick={(e) => handleSectionClick(e, "about")}
                            className="mx-2 text-black"
                        >
                            About
                        </Nav.Link>
                        <Nav.Link
                            href="#doctors"
                            onClick={(e) => handleSectionClick(e, "doctors")}
                            className="mx-2 text-black"
                        >
                            Our Doctors
                        </Nav.Link>
                        <Nav.Link
                            href="#testimonials"
                            onClick={(e) => handleSectionClick(e, "testimonials")}
                            className="mx-2 text-black"
                        >
                            Testimonials
                        </Nav.Link>
                        <Nav.Link
                            href="#contact"
                            onClick={(e) => handleSectionClick(e, "contact")}
                            className="mx-2 text-black"
                        >
                            Contact us
                        </Nav.Link>
                    </Nav>
                    <Button as={Link} to="/login" variant="primary" className="mx-2 btn-sm">
                        Register
                    </Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavbarComponent;