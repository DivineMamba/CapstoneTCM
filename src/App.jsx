import "./App.css";
import { useLayoutEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HeroComponent from "./components/HeroComponent";
import FeaturesComponent from "./components/FeaturesComponent";
import AboutComponent from "./components/AboutComponent";
import DoctorsComponent from "./components/DoctorsComponent";
import TestimonialComponent from "./components/TestimonialComponent";
import LoginPage from "./pages/LoginPage";

function ScrollToLoginTop() {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        if (pathname === "/login") {
            window.scrollTo(0, 0);
        }
    }, [pathname]);

    return null;
}

function HomePage() {
    return (
        <div className="w-100">
            <section id="home">
                <HeroComponent />
            </section>
            <section id="features">
                <FeaturesComponent />
            </section>
            <section id="about">
                <AboutComponent />
            </section>
            <section id="doctors">
                <DoctorsComponent />
            </section>
            <section id="testimonials">
                <TestimonialComponent />
            </section>
        </div>
    );
}

function App() {
    return (
        <HashRouter>
            <ScrollToLoginTop />
            <Routes>
                <Route
                    path="/"
                    element={
                        <MainLayout>
                            <HomePage />
                        </MainLayout>
                    }
                />
                <Route
                    path="/login"
                    element={
                        <MainLayout>
                            <LoginPage />
                        </MainLayout>
                    }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </HashRouter>
    );
}

export default App;
