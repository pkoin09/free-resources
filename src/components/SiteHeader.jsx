const navigation = [
  ['home', 'Home', '/'],
  ['courses', 'Courses', '/courses/'],
  ['jobs', 'Jobs', '/jobs/'],
]

export default function SiteHeader({ page, sectionLinks = [] }) {
  return (
    <>
      <header className={`topbar${page === 'home' ? ' home-topbar' : ''}`}>
        <a className="wordmark" href="/">
          <b>FR</b>
          <span>Free<br />Resources</span>
        </a>
        <nav className="top-tabs" aria-label="Main navigation">
          {navigation.map(([key, label, href]) => (
            <a href={href} aria-current={page === key ? 'page' : undefined} key={key}>{label}</a>
          ))}
        </nav>
      </header>
      {sectionLinks.length > 0 && (
        <nav className="sub-tabs" aria-label={`${page === 'courses' ? 'Course' : 'Job guide'} sections`}>
          {sectionLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
      )}
    </>
  )
}
