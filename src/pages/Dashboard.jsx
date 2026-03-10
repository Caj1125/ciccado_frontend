import { useEffect, useState } from "react";
import { getBugsRequest } from "../api/api";
import BugCard from "../components/BugCard";

function Dashboard() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getBugsRequest();
        setBugs(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const openBugs = bugs.filter((b) => b.status !== "Closed").length;
  const criticalBugs = bugs.filter((b) => b.severity === "Critical").length;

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
      </div>

      <div className="card">
        <h2>Recent Bugs</h2>
        <div className="cards-grid">
          {bugs.slice(0, 6).map((bug) => (
            <BugCard key={bug._id} bug={bug} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
