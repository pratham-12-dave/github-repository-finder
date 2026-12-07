
import { Link } from "react-router-dom";
import { Star, GitFork, Heart, ExternalLink } from "lucide-react";
import { useApp } from "../context/AppContext";

function RepositoryCard({ repo }) {
  const { favorites, toggleFavorite } = useApp();

  const isFavorite = favorites.some(
    (item) => item.id === repo.id
  );

  function formatNumber(number = 0) {
    return new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(number);
  }

  return (
    <article className="repo-card">
      <div className="repo-owner">
        <img
          src={repo.owner.avatar_url}
          alt={repo.owner.login}
        />

        <span>{repo.owner.login}</span>

        <button
          className={isFavorite ? "favorite active" : "favorite"}
          onClick={() => toggleFavorite(repo)}
          title="Add or remove favorite"
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <h3>
        <Link to={`/repository/${repo.owner.login}/${repo.name}`}>
          {repo.name}
        </Link>
      </h3>

      <p className="repo-full-name">{repo.full_name}</p>

      <p className="repo-description">
        {repo.description || "No description available."}
      </p>

      <div className="repo-stats">
        <span><Star size={16} /> {formatNumber(repo.stargazers_count)}</span>
        <span><GitFork size={16} /> {formatNumber(repo.forks_count)}</span>
        <span>{repo.language || "Unknown"}</span>
      </div>

      <div className="repo-footer">
        <span>
          Updated: {new Date(repo.updated_at).toLocaleDateString()}
        </span>

        <Link
          to={`/repository/${repo.owner.login}/${repo.name}`}
          className="details-link"
        >
          Details <ExternalLink size={15} />
        </Link>
      </div>
    </article>
  );
}

export default RepositoryCard;
