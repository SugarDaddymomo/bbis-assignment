interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function FilterBar({
  value,
  onChange,
}: Props) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>
        Status Filter:{" "}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="reviewed">Reviewed</option>
        </select>
      </label>
    </div>
  );
}