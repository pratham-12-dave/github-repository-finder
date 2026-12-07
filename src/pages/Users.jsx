
import { useState } from "react";
import { searchUsers } from "../services/githubApi";
import { useApp } from "../context/AppContext";
import { Search, ExternalLink } from "lucide-react";

function Users() {
  const [keyword, setKeyword] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { addHistory } = useApp();

  async function handleSearch() {
    if (!keyword.trim()) {
      setError("Enter a GitHub username.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await searchUsers(keyword.trim());
      setUsers(data.items || []);
      addHistory(keyword.trim());
    } catch (err) {
      setError(err.message);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <section className="page-heading">
        <h1>Search GitHub Users</h1>
        <p>Discover developers and explore their profiles.</p>
      </section>

      <div className="search-box">
        <input
          value={keyword}
          placeholder="Enter GitHub username..."
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button onClick={handleSearch}>
          <Search size={18} /> Search
        </button>
      </div>

      {loading && <p className="status-message">Searching users...</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="user-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <img src={user.avatar_url} alt={user.login} />
            <h3>{user.login}</h3>
            <p>GitHub Developer</p>

            <a href={user.html_url} target="_blank" rel="noreferrer">
              View Profile <ExternalLink size={15} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Users;
