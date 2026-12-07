
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getRepository,
  getContributors,
  getBranches,
  getLanguages,
} from "../services/githubApi";
import { useApp } from "../context/AppContext";
import { Star, GitFork, ExternalLink, Heart } from "lucide-react";

function RepositoryDetails() {
  const { owner, repo } = useParams();

  const [details, setDetails] = useState(null);
  const [contributors, setContributors] = useState([]);
  const [branches, setBranches] = useState([]);
  const [languages, setLanguages] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const { favorites, toggleFavorite } = useApp();

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      setError("");

      try {
        const [repository, people, branchData, languageData] =
          await Promise.all([
            getRepository(owner, repo),
            getContributors(owner, repo),
            getBranches(owner, repo),
            getLanguages(owner, repo),
          ]);

        setDetails(repository);
        setContributors(people);
        setBranches(branchData);
        setLanguages(languageData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [owner, repo]);

  if (loading) return <p className="status-message">Loading details...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!details) return null;

  const isFavorite = favorites.some(
    (item) => item.id === details.id
  );

  return (

    <div className="details-page">
      <Link to="/" className="back-link">← Back to Search</Link>

      <section className="details-card">
        <div className="details-title">
          <img src={details.owner.avatar_url} alt={owner} />

          <div>
            <h1>{details.name}</h1>
            <p>{details.full_name}</p>
          </div>

          <button
            className={isFavorite ? "favorite active" : "favorite"}
            onClick={() => toggleFavorite(details)}
          >
            <Heart fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "Saved" : "Save"}
          </button>
        </div>

        <p className="details-description">
          {details.description || "No description available."}
        </p>

        <div className="details-stats">
          <span><Star /> {details.stargazers_count} Stars</span>
          <span><GitFork /> {details.forks_count} Forks</span>
          <span>Issues: {details.open_issues_count}</span>
          <span>Watchers: {details.subscribers_count}</span>
        </div>

        <a
          className="primary-link"
          href={details.html_url}
          target="_blank"
          rel="noreferrer"
        >
          Open on GitHub <ExternalLink size={16} />
        </a>
      </section>

      <div className="details-grid">
        <section className="details-card">
          <h2>Repository Information</h2>
          <p><strong>Language:</strong> {details.language || "Unknown"}</p>
          <p><strong>Visibility:</strong> {details.visibility}</p>
          <p><strong>Default branch:</strong> {details.default_branch}</p>
          <p><strong>Size:</strong> {details.size} KB</p>
          <p><strong>Created:</strong> {new Date(details.created_at).toLocaleDateString()}</p>
          <p><strong>Last updated:</strong> {new Date(details.updated_at).toLocaleDateString()}</p>
          <p><strong>License:</strong> {details.license?.name || "Not specified"}</p>
        </section>

        <section className="details-card">
          <h2>Programming Languages</h2>
          {Object.entries(languages).map(([name, bytes]) => (
            <p key={name}>
              {name}: {bytes.toLocaleString()} bytes
            </p>
          ))}
        </section>

        <section className="details-card">
          <h2>Branches</h2>
          {branches.map((branch) => (
            <p key={branch.name}>{branch.name}</p>
          ))}
        </section>

        <section className="details-card">
          <h2>Contributors</h2>
          {contributors.map((person) => (
            <p key={person.id}>
              <img
                src={person.avatar_url}
                alt=""
                className="small-avatar"
              />
              <a href={person.html_url} target="_blank" rel="noreferrer">
                {person.login}
              </a>
              {" "}({person.contributions} contributions)
            </p>
          ))}
        </section>
      </div>
    </div>
  );
}

export default RepositoryDetails;
