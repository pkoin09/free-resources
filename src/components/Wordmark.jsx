import { hrefTo } from "./siteLinks";

// "FR / Free Resources" mark linking Home; inverted for dark backgrounds.
export default function Wordmark({ page, inverted = false }) {
  return (
    <a
      className={inverted ? "wordmark inverted" : "wordmark"}
      href={hrefTo(page, "home")}
    >
      <b>FR</b>
      <span>
        Free
        <br />
        Resources
      </span>
    </a>
  );
}
