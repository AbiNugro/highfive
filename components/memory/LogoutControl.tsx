type LogoutControlProps = {
  label: string;
  onLogout: () => void;
};

export function LogoutControl({ label, onLogout }: LogoutControlProps) {
  return (
    <button
      type="button"
      className="logout-control"
      onClick={onLogout}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M10 5H6.75A1.75 1.75 0 0 0 5 6.75v10.5C5 18.22 5.78 19 6.75 19H10M14.5 8.5 18 12l-3.5 3.5M18 12H9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
