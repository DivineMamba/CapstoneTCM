import NavbarComponent from "../components/NavbarComponent";
import FooterComponent from "../components/FooterComponent";
import BackToTop from "../components/BackToTop";

const MainLayout = ({ children }) => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <NavbarComponent />
            <main className="flex-grow-1 d-flex align-items-center">
                {children}
            </main>
            <FooterComponent />
            <BackToTop />
        </div>
    );
};

export default MainLayout;