import { Cookie, Cpu, Database, FileText, Lock, Trash2 } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Badge from "../../../components/Badge";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import "../privacy.scss";

const PRIVACY_SECTIONS = [
  {
    icon: FileText,
    title: "Resume file handling",
    body: "When you upload a PDF or DOCX resume (up to 5 MB), the backend receives it in memory via Multer memory storage and extracts plain text using pdf-parse or mammoth. The uploaded binary file is not persisted to disk.",
  },
  {
    icon: Database,
    title: "What is stored in your account",
    body: "Each generated interview report is saved in MongoDB linked to your user ID. That document stores the extracted resume text, your self-description, the target job description, and the generated report (match score, questions, skill gaps, and preparation plan) so you can view past reports and download a tailored resume PDF later.",
  },
  {
    icon: Cpu,
    title: "Google Gemini AI processing",
    body: "To generate your match analysis, questions, study plan, and tailored resume HTML, your extracted resume text, self-description, and job description are sent to Google Gemini (@google/genai). Demo Mode uses static client-side fixtures and sends nothing to the backend or Gemini.",
  },
  {
    icon: Cookie,
    title: "Authentication & cookies",
    body: "Sign-in sessions use an HTTP cookie containing a signed JWT (1-day expiration). Signing out clears the cookie and adds the token to a server-side MongoDB blacklist so it cannot be reused.",
  },
  {
    icon: Lock,
    title: "Demo Mode vs. Live Mode",
    body: "Demo Mode (/demo and /demo/report) runs completely in your browser with sample data and optional localStorage task checkboxes. No account, cookies, or server requests are used in Demo Mode.",
  },
  {
    icon: Trash2,
    title: "Data retention & deletion",
    body: "Saved reports remain attached to your account in MongoDB so your history stays available across sessions. Self-serve report deletion is not yet exposed in the web UI; contact the project maintainer or database administrator if you need your account or saved report documents removed.",
  },
];

/**
 * Accurate Privacy Policy page reflecting the verified backend behavior.
 */
export default function Privacy() {
  return (
    <div className="privacy-page">
      <Navbar />

      <main id="main-content" className="privacy-main">
        <div className="container">
          <div className="privacy-header">
            <Badge tone="accent">Privacy Policy</Badge>
            <h1>How Skill Match AI handles your data</h1>
            <p>
              This page documents exactly what happens to your resume, job descriptions, and account
              session when you use Skill Match AI.
            </p>
          </div>

          <div className="privacy-grid">
            {PRIVACY_SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <Card key={section.title} className="privacy-card">
                  <span className="privacy-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                </Card>
              );
            })}
          </div>

          <div className="privacy-actions">
            <Button to="/demo/report" variant="primary">
              Try Demo Mode (No Data Sent)
            </Button>
            <Button to="/welcome" variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
