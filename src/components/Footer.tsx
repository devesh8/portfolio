import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ClarityLine } from "./ui/ClarityLine";
import { ContactLinks } from "./ContactLinks";

const footerLink =
  "inline-flex min-h-11 items-center text-on-inverse-muted transition-colors duration-300 hover:text-on-inverse";

export function Footer() {
  return (
    <footer className="on-dark bg-inverse pb-32 pt-20 text-on-inverse md:pb-12 md:pt-24">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ClarityLine tone="inverse" className="max-w-xs" />
            <p className="t-h3 mt-6 max-w-sm text-on-inverse">
              {site.headline.before} {site.headline.accent}
            </p>
            <p className="t-small mt-4 max-w-sm text-on-inverse-muted">{site.mission}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div>
              <h2 className="t-eyebrow text-on-inverse-muted">Explore</h2>
              <ul className="mt-3">
                <li><Link className={footerLink} to="/">Personal</Link></li>
                <li><Link className={footerLink} to="/passion">Passion</Link></li>
                <li><Link className={footerLink} to="/design">Design</Link></li>
                <li><Link className={footerLink} to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="t-eyebrow text-on-inverse-muted">Case studies</h2>
              <ul className="mt-3">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link className={footerLink} to={`/design/${project.slug}`}>
                      {project.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="t-eyebrow mb-3 text-on-inverse-muted">Elsewhere</h2>
            <ContactLinks tone="dark" />
          </div>
        </div>

        <div className="t-mono mt-16 flex flex-col gap-2 border-t border-line-inverse pt-6 text-on-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            {site.role} · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
