import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  assignBugRequest,
  changeBugStatusRequest,
  getBugByIdRequest,
  getDevelopersRequest,
} from "../api/api";
import { useAuth } from "../context/AuthContext";

const STATUS_OPTIONS = [
  "New",
  "Assigned",
  "In Progress",
  "Fixed",
  "Testing",
  "Closed",
  "Reopened",
];

const toStatusClass = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/\s+/g, "-");

function BugDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [bug, setBug] = useState(null);
  const [status, setStatus] = useState("");
  const [developers, setDevelopers] = useState([]);
  const [assigneeId, setAssigneeId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const canAssign = user?.role === "admin" || user?.role === "manager";

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getBugByIdRequest(id);
        setBug(data);
        setStatus(data.status);
        setAssigneeId(data.assignedTo?._id || "");

        if (canAssign) {
          const devs = await getDevelopersRequest();
          setDevelopers(devs);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load bug");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, canAssign]);

  const onStatusUpdate = async () => {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await changeBugStatusRequest(id, status);
      const refreshed = await getBugByIdRequest(id);
      setBug(refreshed);
      setStatus(refreshed.status);
      setMessage("Status updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status");
    } finally {
      setSaving(false);
    }
  };

  const onAssign = async () => {
    if (!assigneeId) {
      setError("Please select a developer");
      return;
    }

    setAssigning(true);
    setError("");
    setMessage("");

    try {
      const updated = await assignBugRequest(id, assigneeId);
      setBug(updated);
      setStatus(updated.status);
      setAssigneeId(updated.assignedTo?._id || assigneeId);
      setMessage("Bug assigned successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign bug");
    } finally {
      setAssigning(false);
    }
  };

  if (loading) return <div className="page-feedback">Loading bug details...</div>;
  if (error && !bug) return <div className="page-feedback error-text">{error}</div>;

  return (
    <section>
      <div className="page-header">
        <h1>Bug Details</h1>
      </div>

      <div className="card detail-grid">
        <div>
          <h2>{bug.title}</h2>
          <p className="muted-text">{bug.description}</p>
          <div className="detail-list">
            <dl>
              <dt>Severity</dt>
              <dd>
                <span className={`badge badge-${bug.severity?.toLowerCase()}`}>
                  {bug.severity}
                </span>
              </dd>
              <dt>Priority</dt>
              <dd>{bug.priority}</dd>
              <dt>Status</dt>
              <dd>
                <span className={`badge badge-status-${toStatusClass(bug.status)}`}>
                  {bug.status}
                </span>
              </dd>
              <dt>Assigned</dt>
              <dd>{bug.assignedTo?.name || "Unassigned"}</dd>
              <dt>Project</dt>
              <dd>{bug.project?.name || "-"}</dd>
            </dl>
          </div>
        </div>

        <div className="sidebar-actions">
          <div className="form-group">
            <label>Update Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <button
              className="btn btn-primary btn-block"
              onClick={onStatusUpdate}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Status"}
            </button>
          </div>

          {canAssign && (
            <div className="form-group">
              <label>Assign Developer</label>
              <select
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
              >
                <option value="">Select developer</option>
                {developers.map((developer) => (
                  <option key={developer._id} value={developer._id}>
                    {developer.name} ({developer.email})
                  </option>
                ))}
              </select>
              <button
                className="btn btn-primary btn-block"
                onClick={onAssign}
                disabled={assigning}
              >
                {assigning ? "Assigning..." : "Assign"}
              </button>
            </div>
          )}

          {message && <p className="success-text">{message}</p>}
          {error && <p className="error-text">{error}</p>}
        </div>
      </div>
    </section>
  );
}

export default BugDetails;
