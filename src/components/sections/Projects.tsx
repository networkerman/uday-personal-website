import { useState, useRef } from 'react';
import { ExternalLink, ChevronRight, X, TrendingUp, ShoppingCart, Users, Target, Zap, Shield, BadgeIndianRupee, Eye, BarChart, RefreshCw, MessageSquare, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { projects, caseStudies, type Project, type CaseStudy } from '@/lib/projects';
import { cn } from '@/lib/utils';

const tagColors: Record<string, string> = {
  'Netcore CE': 'bg-amber-100 text-amber-800 border-amber-300',
  'Netcore Unbxd': 'bg-orange-100 text-orange-800 border-orange-300',
  'CPaaS': 'bg-blue-100 text-blue-800 border-blue-300',
};

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, ShoppingCart, Users, Target, Zap, Shield, BadgeIndianRupee, Eye, BarChart, RefreshCw, MessageSquare, Trophy,
};

const Projects = () => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();

  const filteredProjects = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <section id="projects" className="py-20 bg-bg relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(45deg, rgba(255,140,0,0.02) 0%, rgba(255,140,0,0.06) 50%, rgba(255,140,0,0.02) 100%)' }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center text-text">Hero Products</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-center text-subt max-w-2xl mx-auto mb-10">
            Products I've built and shipped at Netcore Cloud — driving measurable revenue impact, adoption at scale, and industry recognition.
          </p>
        </motion.div>

        {/* Tag Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <Badge
            variant={activeTag === null ? 'default' : 'outline'}
            className={cn('cursor-pointer px-3 py-1.5', activeTag === null && 'bg-accent text-white')}
            onClick={() => setActiveTag(null)}
          >
            All
          </Badge>
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={activeTag === tag ? 'default' : 'outline'}
              className={cn(
                'cursor-pointer px-3 py-1.5 transition-all',
                activeTag === tag ? tagColors[tag] : 'hover:border-button-bg'
              )}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" ref={projectsRef}>
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Card className="overflow-hidden h-full flex flex-col border border-accent/20 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/5 transition-all bg-gradient-to-br from-surface to-accent/5 group">
                  <div
                    className="h-40 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                      {project.tags.map((tag) => (
                        <span key={tag} className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border', tagColors[tag])}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[10px] font-medium text-subt bg-surface/80 px-2 py-0.5 rounded-full">
                        {project.heroLabel}
                      </span>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-text text-lg">{project.title}</CardTitle>
                    <p className="text-sm text-accent font-medium">{project.tagline}</p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-3">
                    <p className="text-subt text-sm line-clamp-3">{project.solution}</p>

                    {/* Metrics */}
                    {project.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.metrics.map((metric, i) => {
                          const Icon = iconMap[metric.icon] || TrendingUp;
                          return (
                            <div key={i} className="flex items-center gap-1.5 bg-accent/5 rounded-full px-2.5 py-1 text-xs">
                              <Icon className="h-3 w-3 text-accent" />
                              <span className="font-semibold text-text">{metric.value}</span>
                              <span className="text-subt text-[10px]">{metric.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 4).map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 text-[10px] bg-button-bg/10 text-subt rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="pt-2 border-t border-border/50 space-y-1">
                      {project.links.slice(0, 3).map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between text-xs text-subt hover:text-accent transition-colors"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3 flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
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
          className="mt-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center text-text">Case Studies</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-center text-subt max-w-2xl mx-auto mb-10">
            Deep dives into the products that delivered measurable business impact and industry recognition.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {caseStudies.map((cs, idx) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Card className="overflow-hidden border-2 border-accent/10 hover:border-accent/40 hover:shadow-lg transition-all h-full flex flex-col bg-gradient-to-br from-surface to-accent/5 group cursor-pointer"
                  onClick={() => setSelectedCaseStudy(cs)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-1">
                      <Trophy className="h-5 w-5 text-amber-500" />
                      <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Case Study</span>
                    </div>
                    <CardTitle className="text-text text-lg">{cs.title}</CardTitle>
                    <p className="text-sm text-accent">{cs.tagline}</p>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex flex-wrap gap-3 mb-4">
                      {cs.metrics.map((m, i) => (
                        <div key={i} className="text-center">
                          <div className="text-xl font-bold text-accent">{m.value}</div>
                          <div className="text-[10px] text-subt">{m.label}</div>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="text-accent hover:text-accent/80 hover:bg-accent/10 p-0 h-auto">
                      Read Full Case Study <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Case Study Dialog */}
      <Dialog open={!!selectedCaseStudy} onOpenChange={() => setSelectedCaseStudy(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-surface border-accent/20">
          {selectedCaseStudy && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Case Study</span>
                </div>
                <DialogTitle className="text-2xl font-bold text-text">{selectedCaseStudy.title}</DialogTitle>
                <p className="text-accent font-medium">{selectedCaseStudy.tagline}</p>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {selectedCaseStudy.story.map((section, i) => {
                  if (section.isClosingLine && section.heading) {
                    return (
                      <p key={i} className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent via-orange-400 to-amber-500 text-center pt-6 border-t border-border/50">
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
                        <h4 className="text-lg font-bold text-text mb-2">{section.heading}</h4>
                      )}
                      {section.subheading && (
                        <p className="text-subt text-sm mb-3">{section.subheading}</p>
                      )}
                      {section.content && (
                        <p className="text-subt leading-relaxed">{section.content}</p>
                      )}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="space-y-1.5 mt-2">
                          {section.bullets.map((b, j) => (
                            <li key={j} className="flex items-start gap-2 text-subt text-sm">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.metrics && (
                        <div className="grid grid-cols-3 gap-4 p-5 bg-accent/5 rounded-xl border border-accent/10 mt-3">
                          {section.metrics.map((m, j) => {
                            const Icon = iconMap[m.icon] || TrendingUp;
                            return (
                              <div key={j} className="text-center">
                                <Icon className="h-5 w-5 text-accent mx-auto mb-1" />
                                <div className="text-lg font-bold text-text">{m.value}</div>
                                <div className="text-[10px] text-subt">{m.label}</div>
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
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50 mt-6">
                  {selectedCaseStudy.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 text-accent hover:bg-accent/20 text-xs font-medium transition-colors"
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
