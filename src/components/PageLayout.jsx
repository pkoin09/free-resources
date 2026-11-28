import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function PageLayout({
  page,
  skipLink,
  sectionLinks,
  footerDescription,
  children,
}) {
  return (
    <>
      {skipLink && (
        <a className="skip-link" href={skipLink.href}>
          {skipLink.label}
        </a>
      )}
      <SiteHeader page={page} sectionLinks={sectionLinks} />
      {children}
      <SiteFooter page={page} description={footerDescription} />
    </>
  );
}
