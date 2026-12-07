
import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import RepositoryCard from "../components/RepositoryCard";
import Pagination from "../components/Pagination";
import { searchRepositories } from "../services/githubApi";
import { useApp } from "../context/AppContext";
import { useSearchParams } from "react-router-dom";

const emptyFilters = {
    language: "",
    minStars: "",
    minForks: "",
    minSize: "",
};

function Home() {
    const [keyword, setKeyword] = useState("");
    const [activeKeyword, setActiveKeyword] = useState("");
    const [filters, setFilters] = useState(emptyFilters);
    const [sort, setSort] = useState("stars");
    const [repositories, setRepositories] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searchParams] = useSearchParams();

    const { addHistory } = useApp();

    async function loadRepositories(
        searchTerm = activeKeyword,
        currentPage = page,
        currentFilters = filters,
        currentSort = sort
    ) {
        if (!searchTerm.trim()) {
            setError("Please enter a repository keyword.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const data = await searchRepositories({
                keyword: searchTerm,
                page: currentPage,
                perPage: 10,
                ...currentFilters,
                sort: currentSort,
            });

            setRepositories(data.items || []);
            setTotalCount(data.total_count || 0);
        } catch (err) {
            setRepositories([]);
            setTotalCount(0);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    function handleSearch() {
        const value = keyword.trim();

        if (!value) {
            setError("Please enter a repository keyword.");
            return;
        }

        setActiveKeyword(value);
        setPage(1);
        addHistory(value);
        loadRepositories(value, 1);
    }

    function applyFilters() {
        setPage(1);
        loadRepositories(activeKeyword, 1, filters, sort);
    }

    function resetFilters() {
        setFilters(emptyFilters);
        setPage(1);
        loadRepositories(activeKeyword, 1, emptyFilters, sort);
    }

    useEffect(() => {
        if (activeKeyword) {
            loadRepositories(activeKeyword, page, filters, sort);
        }
    }, [page, sort]);

    useEffect(() => {
        const savedSearch = searchParams.get("search");

        if (savedSearch) {
            setKeyword(savedSearch);
            setActiveKeyword(savedSearch);
            setPage(1);
            loadRepositories(savedSearch, 1);
        }
    }, [searchParams]);


    return (
        <div>
            <section className="page-heading">
                <h1>Find GitHub Repositories</h1>
                <p>Explore millions of open-source projects.</p>
            </section>

            <SearchBar
                keyword={keyword}
                setKeyword={setKeyword}
                onSearch={handleSearch}
            />

            <FilterPanel
                filters={filters}
                setFilters={setFilters}
                onApply={applyFilters}
                onReset={resetFilters}
            />

            <div className="results-toolbar">
                <h2>Repository Results</h2>

                <select
                    value={sort}
                    onChange={(e) => {
                        setSort(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="">Best Match</option>
                    <option value="stars">Most Stars</option>
                    <option value="forks">Most Forks</option>
                    <option value="updated">Recently Updated</option>
                </select>
            </div>

            {loading && <p className="status-message">Loading repositories...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && activeKeyword && repositories.length === 0 && (
                <p className="status-message">No repositories found.</p>
            )}

            {!loading && repositories.length > 0 && (
                <>
                    <p className="result-count">
                        Showing {repositories.length} results on page {page}.
                        Total matches: {totalCount.toLocaleString()}
                    </p>

                    <div className="repository-grid">
                        {repositories.map((repo) => (
                            <RepositoryCard key={repo.id} repo={repo} />
                        ))}
                    </div>

                    <Pagination
                        page={page}
                        setPage={setPage}
                        totalCount={totalCount}
                    />
                </>
            )}
        </div>
    );
}

export default Home;
