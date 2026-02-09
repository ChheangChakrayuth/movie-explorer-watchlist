import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="center-state">
      <h2>404 — Page not found</h2>
      <Link to="/">Go back home</Link>
    </div>
  );
}
