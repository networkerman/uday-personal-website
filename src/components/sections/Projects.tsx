import { useState } from 'react';
import { ExternalLink, ChevronRight, TrendingUp, ShoppingCart, Users, Target, Zap, Shield, BadgeIndianRupee, Eye, BarChart, RefreshCw, MessageSquare, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { projects, caseStudies, type CaseStudy } from '@/lib/projects';
import { cn } from '@/lib/utils';

const tagStyle: Record<string, string> = {
  'Netcore CE': 'bg-accent-yellow-soft text-accent-yellow border border-accent-yellow/20',
  'Netcore Unbxd': 'bg-accent-red-soft text-accent-yellow-red border border-accent-yellow-red/20',
  'CPaaS': 'bg-accent-blue-soft text-accent-yellow-blue border border-accent-yellow-blue/20',
};

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, ShoppingCart, Users, Target, Zap, Shield, BadgeIndianRupee, Eye, BarChart, RefreshCw, MessageSquare, Trophy,
};

const Projects = () => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();
  const filteredProjects = activeTag ? projects.filter((p) => p.tags.includes(activeTag)) : projects;

  return (
    <section id="projects" className="py-section bg-canvas">
      <div className="max-w-[1240px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-2 text-center text-ink">Hero Products</h2>
          <div className="w-12 h-px bg-hairline-strong mx-auto mb-4"></div>
          <p className="text-center text-mute max-w-2xl mx-auto mb-10">
            Products I've built and shipped at Netcore Cloud — driving measurable revenue impact, adoption at scale, and industry recognition.
          </p>
        </motion.div>

        {/* Tag Filters — pill-tab style */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTag(null)}
            className={cn(
              'px-3 py-1.5 text-sm rounded-full transition-all',
              activeTag === null
                ? 'bg-surface-elevated text-on-dark'
                : 'text-mute hover:text-body'
            )}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={cn(
                'px-3 py-1.5 text-sm rounded-full transition-all border',
                activeTag === tag
                  ? tagStyle[tag]
                  : 'border-hairline text-mute hover:text-body hover:border-hairline-strong'
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid — Raycast-style cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
              >
                <div className="bg-surface border border-hairline rounded-lg overflow-hidden h-full flex flex-col hover:border-hairline-strong transition-colors group">
                  {/* Image */}
                  <div
                    className="h-36 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
                    <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                      {project.tags.map((t) => (
                        <span key={t} className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full', tagStyle[t])}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow space-y-3">
                    <div>
                      <h3 className="text-base font-medium text-ink">{project.title}</h3>
                      <p className="text-sm text-mute mt-0.5">{project.tagline}</p>
                    </div>

                    <p className="text-sm text-body line-clamp-2">{project.solution}</p>

                    {/* Metrics chips */}
                    {project.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.metrics.map((metric, i) => {
                          const Icon = iconMap[metric.icon] || TrendingUp;
                          return (
                            <div key={i} className="flex items-center gap-1 bg-surface-elevated border border-hairline rounded-md px-2 py-1 text-xs">
                              <Icon className="h-3 w-3 text-accent-yellow" />
                              <span className="font-medium text-on-dark">{metric.value}</span>
                              <span className="text-mute">{metric.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 3).map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 text-[10px] bg-surface-elevated text-mute rounded border border-hairline">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="pt-3 border-t border-hairline space-y-1 mt-auto">
                      {project.links.slice(0, 3).map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between text-xs text-mute hover:text-on-dark transition-colors"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3 flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Case Studies Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-section"
        >
          <h2 className="text-3xl md:text-4xl font-medium mb-2 text-center text-ink">Case Studies</h2>
          <div className="w-12 h-px bg-hairline-strong mx-auto mb-4"></div>
          <p className="text-center text-mute max-w-2xl mx-auto mb-10">
            Deep dives into the products that delivered measurable business impact and industry recognition.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {caseStudies.map((cs, idx) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div
                  className="bg-surface border border-hairline rounded-lg p-6 hover:border-hairline-strong transition-all cursor-pointer h-full"
                  onClick={() => setSelectedCaseStudy(cs)}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Trophy className="h-4 w-4 text-accent-yellow" />
                    <span className="text-xs font-medium text-accent-yellow uppercase tracking-wider">Case Study</span>
                  </div>
                  <h3 className="text-lg font-medium text-ink mb-1">{cs.title}</h3>
                  <p className="text-sm text-mute mb-4">{cs.tagline}</p>

                  <div className="flex flex-wrap gap-4 mb-4">
                    {cs.metrics.map((m, i) => (
                      <div key={i} className="text-center">
                        <div className="text-lg font-semibold text-on-dark">{m.value}</div>
                        <div className="text-[10px] text-mute">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <span className="text-sm text-on-dark inline-flex items-center gap-1">
                    Read Full Case Study <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Case Study Dialog */}
      <Dialog open={!!selectedCaseStudy} onOpenChange={() => setSelectedCaseStudy(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-surface border-hairline text-body">
          {selectedCaseStudy && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="h-4 w-4 text-accent-yellow" />
                  <span className="text-xs font-medium text-accent-yellow uppercase tracking-wider">Case Study</span>
                </div>
                <DialogTitle className="text-2xl font-medium text-ink">{selectedCaseStudy.title}</DialogTitle>
                <p className="text-mute">{selectedCaseStudy.tagline}</p>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {selectedCaseStudy.story.map((section, i) => {
                  if (section.isClosingLine && section.heading) {
                    return (
                      <p key={i} className="text-xl font-medium text-on-dark text-center pt-6 border-t border-hairline">
                        {section.heading}
                      </p>
                    );
                  }
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {section.heading && (
                        <h4 className="text-base font-medium text-ink mb-2">{section.heading}</h4>
                      )}
                      {section.content && (
                        <p className="text-body leading-relaxed text-sm">{section.content}</p>
                      )}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="space-y-1.5 mt-2">
                          {section.bullets.map((b, j) => (
                            <li key={j} className="flex items-start gap-2 text-body text-sm">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-yellow flex-shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.metrics && (
                        <div className="grid grid-cols-3 gap-3 p-4 bg-surface-elevated rounded-lg border border-hairline mt-3">
                          {section.metrics.map((m, j) => {
                            const Icon = iconMap[m.icon] || TrendingUp;
                            return (
                              <div key={j} className="text-center">
                                <Icon className="h-4 w-4 text-accent-yellow mx-auto mb-1" />
                                <div className="text-lg font-semibold text-ink">{m.value}</div>
                                <div className="text-[10px] text-mute">{m.label}</div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {selectedCaseStudy.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-hairline mt-6">
                  {selectedCaseStudy.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-elevated text-on-dark border border-hairline hover:border-hairline-strong text-xs font-medium transition-colors"
                    >
                      {link.label} <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
