import { Link } from "react-router-dom";

function BugTable({ bugs }) {
  if (!bugs.length) {
    return <p className="page-feedback">No bugs found.</p>;
  }

  return (
    <div className="table-container card">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Severity</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Version</th>
            <th>Assigned</th>
            <th>Project</th>
          </tr>
        </thead>
        <tbody>
          {bugs.map((bug) => (
            <tr key={bug._id}>
              <td>
                <Link to={`/bugs/${bug._id}`}>{bug.title}</Link>
              </td>
              <td>
                <span className={`badge badge-${bug.severity?.toLowerCase()}`}>
                  {bug.severity}
                </span>
              </td>
              <td>
                <span className="badge badge-status">
                  {bug.status}
                </span>
              </td>
              <td>{bug.version || "-"}</td>
              <td>{bug.priority}</td>
              <td>{bug.assignedTo?.name || "Unassigned"}</td>
              <td>{bug.project?.name || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BugTable;
