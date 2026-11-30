export default function PostAuthor() {
  return <div className="post-author">
    <span className="admin-badge" aria-label="Verified admin" title="Verified admin">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 2 8 3v6c0 5-4 8.5-8 11-4-2.5-8-6-8-11V5l8-3Z"/><path d="m8 12 3 3 5-6"/></svg>
      <span aria-hidden="true">Admin</span>
    </span>
    <span>Posted by <strong>System</strong></span>
  </div>;
}
