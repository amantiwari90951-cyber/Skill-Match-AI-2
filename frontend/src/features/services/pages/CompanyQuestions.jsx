import { ArrowRight, Building2 } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Badge from "../../../components/Badge";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import "../services.scss";

/**
 * Placeholder route for upcoming Company Questions library.
 */
export default function CompanyQuestions() {
  return (
    <div className="services-page">
      <Navbar />

      <main id="main-content" className="services-main">
        <div className="container">
          <Card className="services-placeholder">
            <span className="services-placeholder__icon" aria-hidden="true">
              <Building2 size={22} strokeWidth={1.75} />
            </span>
            <Badge tone="accent">Coming Soon</Badge>
            <h1>Company Questions</h1>
            <p>
              Curated company-specific technical and behavioral interview question banks are on the
              way. Meanwhile, you can generate tailored questions for any job description or explore
              the interactive Demo Report.
            </p>
            <div className="services-placeholder__actions">
              <Button to="/demo/report" variant="primary">
                Explore Demo Report
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button to="/" variant="secondary">
                Back to Home
              </Button>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
