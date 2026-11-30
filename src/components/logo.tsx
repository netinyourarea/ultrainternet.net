// Ultra Internet text logo. `tone="light"` is for dark backgrounds.
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className={`ui-logo ui-logo-${tone}`} aria-label="Ultra Internet">
      <span className="ui-logo-text" aria-hidden="true">
        <b>Ultra</b>
        <span>Internet</span>
      </span>
    </span>
  );
}
