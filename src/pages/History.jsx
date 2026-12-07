
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { History, Trash2, Search } from "lucide-react";

function HistoryPage() {
  const { history, clearHistory } = useApp();
  const navigate = useNavigate();

  return (
    <div>
      <section className="page-heading">
        <h1><History size={27} /> Search History</h1>
        <p>View and repeat your recent searches.</p>
      </section>

      <div className="history-panel">
        <div className="history-heading">
          <h2>Recent Searches</h2>

          <button
            className="reset-button"
            onClick={clearHistory}
            disabled={history.length === 0}
          >
            <Trash2 size={16} /> Clear History
          </button>
        </div>

        {history.length === 0 ? (
          <p className="status-message">No search history available.</p>
        ) : (
          history.map((item, index) => (
            <div className="history-item" key={`${item}-${index}`}>
              <span><Search size={17} /> {item}</span>

              <button
                onClick={() => {
                  navigate("/");
                  navigate("/?search=" + encodeURIComponent(item));
                }}
              >
                Search Again
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default HistoryPage;
