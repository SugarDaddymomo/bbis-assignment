import type { Message, Analysis } from "../types/Message";

interface Props {
  message: Message | null;
  analysis: Analysis | null;
  onAnalyze: () => void;
  onReview: () => void;
  loading: boolean;
}

export default function MessageDetail({
  message,
  analysis,
  onAnalyze,
  onReview,
  loading,
}: Props) {

  if (!message) {
    return <div>Select a message</div>;
  }

  return (
    <div>
      <h2>Message Details</h2>

      <p>
        <strong>Name:</strong> {message.customerName}
      </p>

      <p>
        <strong>Email:</strong> {message.email}
      </p>

      <p>
        <strong>Message:</strong>
      </p>

      <p>{message.text}</p>

      <button
        onClick={onAnalyze}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze With AI"}
      </button>

      {analysis && (
        <>
          <hr />

          <h3>AI Analysis</h3>

          <p>
            <strong>Summary:</strong> {analysis.summary}
          </p>

          <p>
            <strong>Category:</strong> {analysis.category}
          </p>

          <p>
            <strong>Priority:</strong> {analysis.priority}
          </p>

          <p>
            <strong>Confidence:</strong> {analysis.confidence}
          </p>

          <p>
            <strong>Suggested Reply:</strong>
          </p>

          <p>{analysis.suggestedReply}</p>
        </>
      )}

      <button
        onClick={onReview}
        style={{ marginTop: "20px" }}
      >
        Mark As Reviewed
      </button>
    </div>
  );
}