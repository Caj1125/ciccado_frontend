import { Link } from "react-router-dom";

const toStatusClass = (status) =>
  String(status || "")
    .toLowerCase()
    .replace(/\s+/g, "-");

function BugCard({ bug }) {
  return (
    <Link to={`/bugs/${bug._id}`} className="bug-card-link">
      <article className="card bug-card">
        <h3>{bug.title}</h3>
        <div className="meta-row">
          <span className={`badge badge-${bug.severity?.toLowerCase()}`}>
            {bug.severity}
          </span>
          <span className={`badge badge-status-${toStatusClass(bug.status)}`}>
            {bug.status}
          </span>
        </div>
        <p className="muted-text">{bug.project?.name || "No project"}</p>
      </article>
    </Link>
  );
}

export default BugCard;
