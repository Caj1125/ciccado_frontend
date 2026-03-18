import { useEffect, useState } from "react";
import { getBugsRequest } from "../api/api";
import BugTable from "../components/BugTable";

function Bugs() {
  const [bugs, setBugs] = useState([]);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getBugsRequest();
        setBugs(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load bugs");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

const filteredBugs = bugs.filter((bug) => {
  const matchSearch = bug.title?.toLowerCase().includes(search.toLowerCase());
  const matchSeverity = severityFilter ? bug.severity === severityFilter : true;

  return matchSearch && matchSeverity;
});

  return (
    <section>
      <div className="page-header">
        <h1>Bugs</h1>
      </div>
      <div className="filters-row">
        <input
          type="text"
          placeholder="Search bugs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Severity</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      {loading && <div className="page-feedback">Loading bugs...</div>}
      {error && <div className="page-feedback error-text">{error}</div>}
      {!loading && !error && <BugTable bugs={filteredBugs} />}
    </section>
  );
}

export default Bugs;
