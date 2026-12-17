export function SocialFooter() {
  return (
    <div className="footer-group">
      <h3>Social</h3>
      <a
        href="https://x.com/selfonom"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Selfonom on X"
        data-testid="link-footer-x"
      >
        X
      </a>
      <a
        href="https://github.com/selfonom"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Selfonom on GitHub"
        data-testid="link-footer-github"
      >
        GitHub
      </a>
    </div>
  );
}
