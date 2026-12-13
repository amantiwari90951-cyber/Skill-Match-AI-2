import { useCallback, useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  generateInterviewReport,
  generateResumePdf,
  getAllInterviewReports,
  getInterviewReportById,
} from "../services/interview.api";
import { InterviewContext } from "../interview.context";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  const { interviewId } = useParams();
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState("");

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, error, setError, report, setReport, reports, setReports } = context;

  const generateReport = useCallback(
    async ({ jobDescription, selfDescription, resumeFile }) => {
      setLoading(true);
      setError("");
      try {
        const response = await generateInterviewReport({
          jobDescription,
          selfDescription,
          resumeFile,
        });
        const nextReport = response?.interviewReport ?? response;
        setReport(nextReport);
        return nextReport;
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          "Unable to generate the interview report right now. Please try again.";
        setError(msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setReport]
  );

  const getReportById = useCallback(
    async (id) => {
      setLoading(true);
      setError("");
      try {
        const response = await getInterviewReportById(id);
        const nextReport = response?.interviewReport ?? response;
        setReport(nextReport);
        return nextReport;
      } catch (err) {
        const status = err?.response?.status;
        if (status === 404) {
          setReport(null);
          setError("Interview report not found.");
        } else {
          setError(
            err?.response?.data?.message ||
              "Could not load this interview report. Please check your connection and retry."
          );
        }
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setReport]
  );

  const getReports = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getAllInterviewReports();
      const nextReports = response?.interviewReports ?? [];
      setReports(nextReports);
      return nextReports;
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Unable to load your previous reports. Please try again."
      );
      return [];
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setReports]);

  const getResumePdf = useCallback(async (interviewReportId) => {
    setPdfLoading(true);
    setPdfError("");
    try {
      const response = await generateResumePdf({ interviewReportId });
      const pdfBlob = response?.data ?? response;
      const blob =
        pdfBlob instanceof Blob ? pdfBlob : new Blob([pdfBlob], { type: "application/pdf" });
      const fileUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      const contentDisposition =
        response?.headers?.["content-disposition"] ||
        response?.headers?.["Content-Disposition"] ||
        "";
      const matches = contentDisposition.match(/filename\s*=\s*"?([^";]+)"?/) ?? null;
      const filename = matches?.[1] || `resume_${interviewReportId}.pdf`;

      link.href = fileUrl;
      link.download = filename;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => window.URL.revokeObjectURL(fileUrl), 1500);
      return { ok: true };
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        "Unable to download the tailored resume PDF right now. Please try again.";
      setPdfError(msg);
      return { ok: false, message: msg };
    } finally {
      setPdfLoading(false);
    }
  }, []);

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    } else {
      getReports();
    }
  }, [interviewId, getReportById, getReports]);

  return {
    loading,
    error,
    pdfLoading,
    pdfError,
    report,
    reports,
    generateReport,
    getReportById,
    getReports,
    getResumePdf,
  };
};
