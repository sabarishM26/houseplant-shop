import "./LandingPage.css";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <h1>Houseplant Shop</h1>

      <p>
        We provide fresh, eco-friendly indoor plants to bring life,
        beauty, and clean air into your home.
      </p>

      <button onClick={() => navigate("/products")}>
        Get Started
      </button>
    </div>
  );
}

export default LandingPage;
