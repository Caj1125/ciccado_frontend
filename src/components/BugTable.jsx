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
            <th>Status</th>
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
              <td>{bug.severity}</td>
              <td>{bug.status}</td>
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
