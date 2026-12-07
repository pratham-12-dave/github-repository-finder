
import RepositoryCard from "../components/RepositoryCard";
import { useApp } from "../context/AppContext";
import { Heart } from "lucide-react";

function Favorites() {
  const { favorites } = useApp();

  return (
    <div>
      <section className="page-heading">
        <h1><Heart size={27} /> My Favorites</h1>
        <p>Your saved GitHub repositories.</p>
      </section>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <Heart size={40} />
          <h2>No Favorites Yet</h2>
          <p>Click the heart icon on a repository to save it.</p>
        </div>
      ) : (
        <div className="repository-grid">
          {favorites.map((repo) => (
            <RepositoryCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
