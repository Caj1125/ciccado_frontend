import { useEffect, useMemo, useState } from "react";
import { getBugsRequest, getProjectsRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    description: ""
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [projectData, bugData] = await Promise.all([
          getProjectsRequest(),
          getBugsRequest(),
        ]);
        setProjects(projectData);
        setBugs(bugData);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load projects");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const bugCountByProject = useMemo(() => {
    const map = new Map();
    bugs.forEach((bug) => {
      const projectId = bug.project?._id;
      if (projectId) {
        map.set(projectId, (map.get(projectId) || 0) + 1);
      }
    });
    return map;
  }, [bugs]);

  return (
    <section>
      <div className="page-header-with-action">
        <h1>Projects</h1>

        {(user?.role === "manager" || user?.role === "admin") && (
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            Create Project
          </button>
        )}
      </div>
      {loading && <div className="page-feedback">Loading projects...</div>}
      {error && <div className="page-feedback error-text">{error}</div>}

      {!loading && !error && (
        <div className="cards-grid">
          {projects.map((project) => (
            <article className="card" key={project._id}>
              <h3>{project.name}</h3>
              <p className="muted-text">{project.description || "No description"}</p>
              <p>
                <strong>Bugs:</strong> {bugCountByProject.get(project._id) || 0}
              </p>
            </article>
          ))}
        </div>
      )}
      {showForm && (
        <div className="card form-card form-modal">
          <h3>Create Project</h3>

          <div className="form-group">
            <label>Name</label>
            <input
              placeholder="Project Name"
              value={newProject.name}
              onChange={(e) =>
                setNewProject({ ...newProject, name: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Description"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
            />
          </div>

          <div className="form-actions">
            <button className="btn btn-primary">
              Create
            </button>

            <button
              className="btn btn-outline"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </section>
  );
}

export default Projects;
