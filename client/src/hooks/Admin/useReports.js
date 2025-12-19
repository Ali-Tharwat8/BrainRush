import { useState, useEffect } from "react";
import { z } from "zod";
import api from '../../lib/axios'; 
import { toast } from "sonner";

// Zod Schema to validate incoming reports
const ReportSchema = z.object({
  id: z.string(),
  reporter: z.string(),
  target: z.string(),
  content: z.string(),
  roomCode: z.string().optional().default("N/A"),
  timestamp: z.string(),
  status: z.enum(["pending", "rejected", "accepted"]),
});

export const useReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch Reports
  const fetchReports = async () => {
    try {
      const { data } = await api.get("/report"); 
      // Validate data with Zod 
      const parsedData = z.array(ReportSchema).parse(data);
      setReports(parsedData);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Failed to load reports");
    } finally {
      setLoading(false);
    }
  };

  // 2. Handle Actions (Ban/Dismiss)
  const handleReportAction = async (reportId, action) => {
    // Optimistic UI Update (Instant feedback)
    const originalReports = [...reports];
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? { ...r, status: action === "ban" ? "resolved" : "dismissed" }
          : r
      )
    );

    try {
      // Send to Backend
      await api.post(`/report/${reportId}/resolve`, { action });
      
      if (action === "ban") {
        toast.success("User banned & reporter notified.");
      } else {
        toast.info("Report dismissed & reporter notified.");
      }
    } catch (error) {
      // Revert if failed
      setReports(originalReports); 
      toast.error("Failed to process action");
    }
  };

  // Load on mount
  useEffect(() => {
    fetchReports();
  }, []);

  return { reports, loading, handleReportAction };
};