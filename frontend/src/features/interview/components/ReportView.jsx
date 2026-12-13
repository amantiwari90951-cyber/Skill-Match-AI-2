import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Code2,
  Download,
  Lock,
  Map,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import ScoreRing from "../../../components/ScoreRing";
import QuestionAccordion from "./QuestionAccordion";
import RoadmapTimeline from "./RoadmapTimeline";
import SkillGapSection from "./SkillGapSection";
import ScoreBreakdown from "./ScoreBreakdown";

function getScoreVerdict(score) {
  if (score >= 80) return "Strong match — focus on system nuances and storytelling.";
  if (score >= 65) return "Solid baseline — closing the high-priority gaps will boost your odds.";
  return "Developing fit — prioritize the 7-day study roadmap before applying.";
}

/**
 * Reusable report experience shared identically between Live Mode and Demo Mode.
 */
export default function ReportView({
  report,
  reportId,
  isDemo = false,
  onDownloadPdf,
  isDownloading = false,
  pdfError = "",
}) {
  const [activeTab, setActiveTab] = useState("technical");
  const [showDemoResumePrompt, setShowDemoResumePrompt] = useState(false);

  const technicalQuestions = report.technicalQuestions || [];
  const behavioralQuestions = report.behavioralQuestions || [];
  const preparationPlan = report.preparationPlan || [];
  const skillGaps = report.skillGaps || [];
  const matchedSkills = report.matchedSkills || [];
  const matchScore = report.matchScore ?? 0;

  const navItems = [
    {
      key: "technical",
      label: "Technical Questions",
      icon: Code2,
      count: technicalQuestions.length,
    },
    {
      key: "behavioral",
      label: "Behavioral Questions",
      icon: MessageSquare,
      count: behavioralQuestions.length,
    },
    {
      key: "roadmap",
      label: "Road Map",
      icon: Map,
      count: preparationPlan.length,
    },
  ];

  const handleResumeAction = () => {
    if (isDemo) {
      setShowDemoResumePrompt(true);
      return;
    }
    onDownloadPdf?.();
  };

  return (
    <div className="report-shell">
      <Navbar />

      <main id="main-content" className="report-page">
        {isDemo ? (
          <div className="demo-banner" role="region" aria-label="Demo mode notice">
            <div className="demo-banner__left">
              <Badge tone="accent">
                <Sparkles size={13} strokeWidth={1.75} aria-hidden="true" />
                Demo Mode
              </Badge>
              <span>
                You are exploring a sample report for Northwind Labs. Changes here stay local to
                your browser.
              </span>
            </div>
            <Button to="/register" variant="primary" size="sm">
              Create free account to analyze your own resume
            </Button>
          </div>
        ) : (
          <div>
            <Button to="/app" variant="ghost" size="sm">
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              Back to Workspace
            </Button>
          </div>
        )}

        <header className="report-hero">
          <ScoreRing score={matchScore} size={120} strokeWidth={9} label="MATCH" />

          <div className="report-hero__meta">
            <div className="report-hero__eyebrow">
              <Badge tone={isDemo ? "accent" : "neutral"}>
                {isDemo ? "Sample Report" : "Saved Report"}
              </Badge>
              {report.company ? (
                <span>
                  {report.company}
                  {report.level ? ` · ${report.level}` : ""}
                </span>
              ) : report.createdAt ? (
                <span>Generated {new Date(report.createdAt).toLocaleDateString()}</span>
              ) : null}
            </div>

            <h1>{report.title || "Technical Interview Plan"}</h1>
            <p className="report-hero__verdict">{getScoreVerdict(matchScore)}</p>

            {(matchedSkills.length > 0 || skillGaps.length > 0) && (
              <div className="report-hero__chips">
                {matchedSkills.length > 0 ? (
                  <div className="chip-group" aria-label="Matched skills">
                    {matchedSkills.map((skill) => (
                      <span key={skill} className="skill-chip skill-chip--matched">
                        <CheckCircle2 size={12} strokeWidth={1.75} aria-hidden="true" />
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}

                {skillGaps.length > 0 ? (
                  <div className="chip-group" aria-label="Skill gaps">
                    {skillGaps.map((gap, index) => (
                      <span key={`${gap.skill}-${index}`} className="skill-chip skill-chip--gap">
                        <AlertTriangle size={12} strokeWidth={1.75} aria-hidden="true" />
                        {gap.skill}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
          </div>

          <div className="report-hero__actions">
            <Button
              variant="primary"
              onClick={handleResumeAction}
              disabled={!isDemo && isDownloading}
            >
              {isDemo ? (
                <>
                  <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
                  Tailored Resume PDF
                </>
              ) : (
                <>
                  <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                  {isDownloading ? "Generating PDF..." : "Download Resume"}
                </>
              )}
            </Button>
          </div>
        </header>

        <div className="report-layout">
          <aside className="report-sidebar" aria-label="Report sections">
            <div className="report-sidebar__label">Sections</div>
            <div role="tablist" aria-label="Report section tabs" style={{ display: "contents" }}>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`report-sidebar__item ${isActive ? "report-sidebar__item--active" : ""}`}
                    onClick={() => setActiveTab(item.key)}
                  >
                    <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    <span>{item.label}</span>
                    <span className="report-sidebar__count">{item.count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="report-content" aria-live="polite">
            <div className="content-header">
              <h2>
                {activeTab === "technical"
                  ? "Technical Questions"
                  : activeTab === "behavioral"
                    ? "Behavioral Questions"
                    : "7-Day Preparation Road Map"}
              </h2>
              <span className="content-header__count">
                {activeTab === "technical"
                  ? `${technicalQuestions.length} questions`
                  : activeTab === "behavioral"
                    ? `${behavioralQuestions.length} questions`
                    : `${preparationPlan.length} days`}
              </span>
            </div>

            {activeTab === "technical" && (
              <QuestionAccordion items={technicalQuestions} sectionId="technical" />
            )}
            {activeTab === "behavioral" && (
              <QuestionAccordion items={behavioralQuestions} sectionId="behavioral" />
            )}
            {activeTab === "roadmap" && (
              <RoadmapTimeline preparationPlan={preparationPlan} reportKey={reportId || report._id} />
            )}

            {pdfError ? (
              <div className="auth-error" role="alert">
                {pdfError}
              </div>
            ) : null}

            {isDemo && showDemoResumePrompt ? (
              <div className="demo-signup-prompt" role="status">
                <p>
                  <strong>Sign up to generate your tailored resume:</strong> Live accounts create a
                  customized ATS-friendly PDF resume from your uploaded profile and job description.
                </p>
                <Button to="/register" variant="primary" size="sm">
                  Create free account
                </Button>
              </div>
            ) : (
              <div
                style={{
                  marginTop: "8px",
                  paddingTop: "16px",
                  borderTop: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  {isDemo
                    ? "Tailored PDF generation is available in Live Mode."
                    : "Export an ATS-friendly PDF resume tailored to this job description."}
                </span>
                <Button
                  variant={isDemo ? "secondary" : "primary"}
                  onClick={handleResumeAction}
                  disabled={!isDemo && isDownloading}
                >
                  {isDemo ? (
                    <>
                      <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
                      Sign up to generate your tailored resume
                    </>
                  ) : (
                    <>
                      <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                      {isDownloading ? "Generating PDF..." : "Download Resume PDF"}
                    </>
                  )}
                </Button>
              </div>
            )}
          </section>

          <aside className="report-summary" aria-label="Report summary">
            <ScoreBreakdown
              matchScore={matchScore}
              skillGaps={skillGaps}
              scoreBreakdown={report.scoreBreakdown}
            />
            <SkillGapSection skillGaps={skillGaps} />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
