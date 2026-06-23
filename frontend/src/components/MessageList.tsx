import type { Message } from "../types/Message";

interface Props {
  messages: Message[];
  onSelect: (message: Message) => void;
}

export default function MessageList({
  messages,
  onSelect,
}: Props) {
  return (
    <div>
      <h2>Messages</h2>

      {messages.map((message) => (
        <div
          key={message.id}
          onClick={() => onSelect(message)}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            cursor: "pointer",
          }}
        >
          <strong>{message.customerName}</strong>

          <div>
            {message.reviewed ? "🟢 Reviewed" : "🔴 Pending"}
          </div>
        </div>
      ))}
    </div>
  );
}