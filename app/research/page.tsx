import type { CSSProperties } from 'react';
import { Header, Footer, PageHero } from '../components';
import { researchPosts } from '../fleet-data';
import { editorialPhotography } from '../editorial-photography';
import { site } from '../data';

export const metadata = {
  title: 'Research',
  description: 'Source-backed analysis for Philippines-based support operations.',
  alternates: { canonical: '/research' },
};

const readerDate = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const formatDate = (value: string) => readerDate.format(new Date(`${value}T00:00:00Z`));

export default function Research() {
  const featured = researchPosts.slice(0, 6);
  const archive = researchPosts.slice(featured.length);
  const clusters = Array.from(new Set(archive.map((post) => post.cluster)));

  if (!researchPosts.length) return <><Header/><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/remote-team-handoffs-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(8, 27, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/remote-team-handoffs-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">U.S. admin hiring: 80.6% cite over 6 months of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/shared-office-support-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(8, 27, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/shared-office-support-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Shared office support: 87.3% of office assistants report constant contact</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/building-a-remote-customer-support-team-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(8, 27, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/building-a-remote-customer-support-team-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Building a remote customer support team</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/hire-remote-filipino-team\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(8, 27, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/hire-remote-filipino-team.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Hiring in the Philippines: When do working hours overlap?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>We checked 21 job ads in the Philippines. We found “Google Workspace” in 4 and “Slack” in 1. Here is what those words can tell us about the work.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/philippines-remote-team-productivity-tools\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(51, 71, 90);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/philippines-remote-team-productivity-tools.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which tools do Philippine virtual assistant ads mention?</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main><Footer/></>;
return (
    <>
      <Header />
      <main className="fo-page fo-index-page"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/hire-remote-filipino-team\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(8, 27, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/hire-remote-filipino-team.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Hiring in the Philippines: When do working hours overlap?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
        <PageHero
          eyebrow="Research library"
          title={<>Evidence for better <span className="fo-grad">operating decisions.</span></>}
          lead="Source-backed analysis for buyers planning Philippines-based support, operations, and remote staffing workflows."
          image="/optimization/research-briefing.webp"
          imageAlt="Colleagues preparing a research report with charts"
          imageCaption="Read the evidence before you choose the role."
          actions={<a className="fo-btn fo-btn--ghost" href="/blog">Read the practical guides ↗</a>}
        /><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/remote-team-handoffs-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(8, 27, 42);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/remote-team-handoffs-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">U.S. admin hiring: 80.6% cite over 6 months of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/philippines-remote-team-productivity-tools\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(51, 71, 90);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/philippines-remote-team-productivity-tools.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Space Grotesk', Manrope, system-ui, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which tools do Philippine virtual assistant ads mention?</strong><span>Read the study &rarr;</span></span></a></div>"}} />

        <section className="fo-section">
          <div className="container">
            <div className="fo-index-toolbar">
              <p>Each brief pairs a source review with the operating implications for a buyer.</p>
              <span>{researchPosts.length} research briefs</span>
            </div>

            <div className="fo-research-grid">
              {featured.map((post, index) => {
                const photo = editorialPhotography[index] || editorialPhotography[0];
                return (
                  <a
                    className="fo-post-card"
                    href={`/research/${post.slug}`}
                    key={post.slug}
                    data-reveal
                    style={{ '--fo-delay': `${(index % 3) * 60}ms` } as CSSProperties}
                  >
                    <div className="fo-post-media">
                      <img src={photo.src} alt={photo.alt} loading="lazy" />
                      <span>{post.cluster}</span>
                    </div>
                    <div className="fo-post-body">
                      <span className="fo-post-meta">{post.readTime}</span>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <span className="fo-link">Read the brief ↗</span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="fo-archive" id="research-archive">
              <div className="fo-head" data-reveal>
                <div>
                  <p className="fo-eyebrow">Complete archive</p>
                  <h2>Find a focused research brief.</h2>
                </div>
                <p>Browse every published brief by topic. All article URLs remain available.</p>
              </div>
              {clusters.map((cluster) => {
                const items = archive.filter((post) => post.cluster === cluster);
                return (
                  <details key={cluster}>
                    <summary>
                      <span>{cluster}</span>
                      <small>{items.length} {items.length === 1 ? 'brief' : 'briefs'}</small>
                    </summary>
                    <div className="fo-archive-links">
                      {items.map((post) => (
                        <a href={`/research/${post.slug}`} key={post.slug}>
                          <span className="fo-archive-title">{post.title}</span>
                          <span>Read ↗</span>
                        </a>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
