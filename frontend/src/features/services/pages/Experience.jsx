import { ArrowRight, BadgeCheck } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Badge from "../../../components/Badge";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import "../services.scss";

/**
 * Placeholder route for upcoming Candidate Experience showcase.
 */
export default function Experience() {
  return (
    <div className="services-page">
      <Navbar />

      <main id="main-content" className="services-main">
        <div className="container">
          <Card className="services-placeholder">
            <span className="services-placeholder__icon" aria-hidden="true">
              <BadgeCheck size={22} strokeWidth={1.75} />
            </span>
            <Badge tone="accent">Coming Soon</Badge>
            <h1>Experience</h1>
            <p>
              Real candidate interview timelines, preparation benchmarks, and role-level insights
              are currently in development. Check back soon or try Demo Mode right now.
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
