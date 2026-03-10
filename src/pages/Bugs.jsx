import { useEffect, useState } from "react";
import { getBugsRequest } from "../api/api";
import BugTable from "../components/BugTable";

function Bugs() {
  const [bugs, setBugs] = useState([]);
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

  return (
    <section>
      <div className="page-header">
        <h1>Bugs</h1>
      </div>
      {loading && <div className="page-feedback">Loading bugs...</div>}
      {error && <div className="page-feedback error-text">{error}</div>}
      {!loading && !error && <BugTable bugs={bugs} />}
    </section>
  );
}

export default Bugs;
