import { useEffect, useState } from "react";
import api from "./services/api";
import MessageList from "./components/MessageList";
import MessageDetail from "./components/MessageDetail";
import type { Message, Analysis } from "./types/Message";
import FilterBar from "./components/FilterBar";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setError("");
      const response = await api.get("/messages");
      setMessages(response.data);
    } catch (err) {
      setError("Failed to load messages.");
      console.error(err);
    }
  };

  const reviewMessage = async () => {
    if (!selectedMessage) return;
    try {
      setError("");
      await api.post(
        `/messages/${selectedMessage.id}/review`
      );
      await fetchMessages();
      setSelectedMessage({
        ...selectedMessage,
        reviewed: true,
        status: "reviewed",
      });
    } catch (err) {
      setError("Failed to mark message as reviewed.");
      console.error(err);
    }
  };

  const analyzeMessage = async () => {
    if (!selectedMessage) return;
    setLoading(true);
    try {
      setError("");
      const response = await api.post(
        `/messages/${selectedMessage.id}/analyze`
      );
      setAnalysis(response.data);
    } catch (err) {
      setError("Failed to analyze message.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredMessages = messages.filter((message) => {
    const matchesStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "reviewed"
        ? message.reviewed
        : !message.reviewed;

    const matchesSearch =
      message.customerName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      message.email
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Support Triage Dashboard</h1>
      {error && (
        <div
          style={{
            backgroundColor: "#ffebee",
            color: "#c62828",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "4px",
          }}
        >
          {error}
        </div>
      )}
      <FilterBar
        value={statusFilter}
        onChange={setStatusFilter}
      />
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by customer name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px",
            width: "300px",
          }}
        />
      </div>
      <button
        onClick={() => setSearchTerm("")}
        style={{ marginLeft: "10px" }}
      >
        Clear
      </button>
      <p>
        Showing {filteredMessages.length} of {messages.length} messages
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "20px",
          alignItems: "start",
        }}
      >
        <MessageList
          messages={filteredMessages}
          onSelect={(message) => {
            setSelectedMessage(message);
            setAnalysis(null);
          }}
        />
        <MessageDetail
          message={selectedMessage}
          analysis={analysis}
          onAnalyze={analyzeMessage}
          onReview={reviewMessage}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;