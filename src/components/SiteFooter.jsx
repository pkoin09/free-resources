export default function SiteFooter({ page, description }) {
  return (
    <footer>
      <a className="wordmark inverted" href="/">
        <b>FR</b>
        <span>Free<br />Resources</span>
      </a>
      <p>{description}</p>
      <div>
        <a href="/courses/">Courses</a>
        <a href="/jobs/">Jobs</a>
      </div>
    </footer>
  )
}
