import { useEffect, useMemo, useState } from "react";
import { getBugsRequest, getProjectsRequest } from "../api/api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      <div className="page-header">
        <h1>Projects</h1>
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
    </section>
  );
}

export default Projects;
