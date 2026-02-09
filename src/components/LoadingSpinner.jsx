export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="center-state">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
}
