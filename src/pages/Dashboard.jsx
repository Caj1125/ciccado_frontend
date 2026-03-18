import { useEffect, useState } from "react";
import { getAnalyticsRequest, getBugsRequest } from "../api/api";
import AnalyticsCharts from "../components/AnalyticsCharts";

function Dashboard() {
  const [bugs, setBugs] = useState([]);
  const [analytics, setAnalytics] = useState({
    trend: [],
    priorityBreakdown: {
      Critical: 0,
      High: 0,
      Medium: 0,
      Low: 0,
    },
    resolutionRate: 0,
    avgResolutionTime: "0.0 hours",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [bugsData, analyticsData] = await Promise.all([
          getBugsRequest(),
          getAnalyticsRequest(),
        ]);

        setBugs(Array.isArray(bugsData) ? bugsData : []);
        setAnalytics({
          trend: analyticsData?.trend || [],
          priorityBreakdown: {
            Critical: analyticsData?.priorityBreakdown?.Critical || 0,
            High: analyticsData?.priorityBreakdown?.High || 0,
            Medium: analyticsData?.priorityBreakdown?.Medium || 0,
            Low: analyticsData?.priorityBreakdown?.Low || 0,
          },
          resolutionRate: Number(analyticsData?.resolutionRate || 0),
          avgResolutionTime: analyticsData?.avgResolutionTime || "0.0 hours",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const openBugs = bugs.filter((b) => b.status !== "Closed").length;
  const criticalBugs = bugs.filter(
    (b) => b.severity === "Critical" || b.priority === "Critical"
  ).length;
  const resolutionRate = Number(analytics.resolutionRate || 0);

  if (loading) return <div className="page-feedback">Loading dashboard...</div>;
  if (error) return <div className="page-feedback error-text">{error}</div>;

  return (
    <section>
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <span className="stat-label">Total Bugs</span>
          <span className="stat-value">{bugs.length}</span>
        </div>
        <div className="stat-card danger">
          <span className="stat-label">Open Bugs</span>
          <span className="stat-value">{openBugs}</span>
        </div>
        <div className="stat-card warning">
          <span className="stat-label">Critical Bugs</span>
          <span className="stat-value">{criticalBugs}</span>
        </div>
        <div className="stat-card accent">
          <span className="stat-label">Resolution Rate</span>
          <span className="stat-value">{resolutionRate.toFixed(2)}%</span>
          <div className="resolution-progress" aria-label="Resolution rate progress">
            <span style={{ width: `${Math.max(0, Math.min(resolutionRate, 100))}%` }} />
          </div>
        </div>
      </div>

      <div className="stats-grid metrics-row">
        <div className="stat-card neutral">
          <span className="stat-label">Average Resolution Time</span>
          <span className="stat-value metric-value">{analytics.avgResolutionTime}</span>
        </div>
      </div>

      <AnalyticsCharts
        trend={analytics.trend}
        priorityBreakdown={analytics.priorityBreakdown}
      />
    </section>
  );
}

export default Dashboard;
