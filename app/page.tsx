"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { animate, stagger } from 'animejs';
import { 
  Sun, Moon, Mail, ChevronRight, ChevronLeft, MapPin, 
  Linkedin, Github, Layout, Settings, Briefcase, 
  Award, GraduationCap, ExternalLink, FolderOpen,
  ArrowUpRight, Palette, PenTool, Layers3, MonitorSmartphone, Sparkles, X
} from "lucide-react";

// --- DYNAMIC DATA OBJECTS ---
const SKILLS_DATA = [
  { category: "Solution & Client Delivery", items: ["Client Discovery", "Technical Scoping", "Rapid Prototyping", "UI/UX Iteration", "End-to-End Deployment"] },
  { category: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Flutter"] },
  { category: "Backend, Cloud & Integrations", items: ["Node.js", "Express", "PostgreSQL", "Supabase", "REST APIs", "Stripe", "Vercel"] },
  { category: "CMS & E-Commerce", items: ["WordPress", "Elementor", "Shopify", "BigCommerce", "Webflow", "WooCommerce"] },
  { category: "AI & Design", items: ["Python", "PyTorch", "TensorFlow", "Prompt Engineering", "Figma", "Photoshop", "Illustrator"] },
];

const EXPERIENCE_DATA = [
  { role: "Forward Deployed Engineer", company: "NewDriverProgramme (NDP) · Remote", year: "2026 - Present", active: true },
  { role: "Junior Full-Stack Web Developer", company: "NewDriverProgramme (NDP) · Remote", year: "2026" },
  { role: "AI Data Specialist", company: "Alignerr · Contract", year: "2026" },
  { role: "UI/UX Designer and Full-Stack Developer", company: "iWave Inc., Makati, Philippines", year: "2025 - 2026" },
  { role: "Front-End Developer & UI/UX Designer", company: "Empatho Pte Ltd., Singapore", year: "2025 - 2026" },
  { role: "Software Developer Intern", company: "iWave Inc., Makati, Philippines", year: "2025" },
  { role: "Tech Executive Officer", company: "Linetype Technologies Pte Ltd., Singapore", year: "2024" },
  { role: "Graphic Designer and Social Media Manager", company: "Office of a Public Figure", year: "2024" },
  { role: "Front-End Developer and Chief Design Officer", company: "Startup: Cygntek (OneLoyal)", year: "2023" },
];

// Added 'url' property to make these clickable
const PROJECTS_DATA = [
  { 
    id: 1, 
    title: "ONELOYAL", 
    category: "Mobile App Development", 
    lightImg: "/proj1-light.png", 
    darkImg: "/proj1-dark.png",
    url: "https://play.google.com/store/apps/details?id=com.cygntek.oneloyal&pcampaignid=web_share" 
  },
  { 
    id: 2, 
    title: "Linetype", 
    category: "Web Development and Mobile App Designing", 
    lightImg: "/proj2-light.png", 
    darkImg: "/proj2-dark.png",
    url: "https://www.linetype.co/" 
  },
  { 
    id: 3, 
    title: "Empatho Website", 
    category: "Front-End Development", 
    lightImg: "/proj3-light.png", 
    darkImg: "/proj3-dark.png",
    url: "https://empatho.sg/" 
  },
  { 
    id: 4, 
    title: "iWave Website", 
    category: "Full-Stack Web Development", 
    lightImg: "/proj4-light.png", 
    darkImg: "/proj4-dark.png",
    url: "https://iwave.com.ph/"
  },
];

const DESIGN_PORTFOLIO_URL = "https://www.canva.com/design/DAGpsOQaUuw/yrOSnsScmCKZj4Z-fovUEA/edit?utm_content=DAGpsOQaUuw&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton";

const DESIGN_LAYOUT_CLASSES = [
  "design-marquee__card--left",
  "design-marquee__card--upper-left",
  "design-marquee__card--lower-left",
  "design-marquee__card--center",
  "design-marquee__card--upper-right",
  "design-marquee__card--lower-right",
  "design-marquee__card--right",
];

const DESIGN_SHOWCASE_DATA = [
  "4", "5", "6", "7", "9", "10", "11", "12", "13", "14", "15", "16",
  "17", "18", "19", "20", "21", "22", "23", "24", "26", "27", "28", "29",
].map((id, index) => ({
  id,
  index,
  label: `Preview design frame ${id}`,
  image: `/charlene-showcase/${id}.png`,
}));

const DESIGN_MARQUEE_PANELS = Array.from(
  { length: Math.ceil(DESIGN_SHOWCASE_DATA.length / DESIGN_LAYOUT_CLASSES.length) },
  (_, panelIndex) =>
    DESIGN_LAYOUT_CLASSES.map((layoutClass, slotIndex) => {
      const designItem =
        DESIGN_SHOWCASE_DATA[
          (panelIndex * DESIGN_LAYOUT_CLASSES.length + slotIndex) % DESIGN_SHOWCASE_DATA.length
        ];

      return {
        ...designItem,
        layoutClass,
        slotKey: `${panelIndex}-${slotIndex}-${designItem.id}`,
      };
    })
);

const DESIGN_TOOLBELT = [
  { icon: Palette, label: "Visual Systems" },
  { icon: PenTool, label: "UI Explorations" },
  { icon: Layers3, label: "Brand Layers" },
  { icon: MonitorSmartphone, label: "Responsive Screens" },
  { icon: Sparkles, label: "Motion Detail" },
  { icon: Layout, label: "Layout Studies" },
];

const CERTIFICATIONS_DATA = [
  { title: "Google IT Support Professional Certificate", issuer: "Google, 2025" },
  { title: "Networking Basics", issuer: "Cisco, 2025" },
  { title: "Technical Support Fundamentals", issuer: "Google, 2024" },
  { title: "Overview of AI", issuer: "Huawei, 2024" },
];

const AWARDS_DATA = [
  { title: "Civil Service Commission, Professional Passer", issuer: "March 2024" },
  { title: "R.A. 7687 Undergraduate S&T Scholarship", issuer: "DOST" },
  { title: "President’s Lister", issuer: "Bulacan State University 2024-2025" },
  { title: "Dean’s Lister", issuer: "Bulacan State University 2023-2025" },
];

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [selectedDesignIndex, setSelectedDesignIndex] = useState<number | null>(null);
  const portfolioRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const designTrackRef = useRef<HTMLDivElement>(null);
  const designSequenceWidthRef = useRef(0);
  const designOffsetRef = useRef(0);
  const designHoveringRef = useRef(false);
  const designDraggingRef = useRef(false);
  const designDragStartXRef = useRef(0);
  const designDragStartOffsetRef = useRef(0);
  const designMovedDuringDragRef = useRef(false);

  useEffect(() => {
    animate('.animate-hero',{
      translateY: [50, 0],
      opacity: [0, 1],
      delay: stagger(150),
      easing: 'easeOutExpo',
      duration: 1200,
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.portfolio-card-animate');
            animate(cards, {
              translateY: [50, 0],
              opacity: [0, 1],
              delay: stagger(100),
              easing: 'easeOutExpo',
              duration: 1000,
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (portfolioRef.current) observer.observe(portfolioRef.current);
    if (projectsRef.current) observer.observe(projectsRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;

    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    if (selectedDesignIndex === null) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDesignIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedDesignIndex((current) =>
          current === null ? current : (current + 1) % DESIGN_SHOWCASE_DATA.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedDesignIndex((current) =>
          current === null
            ? current
            : (current + DESIGN_SHOWCASE_DATA.length - 1) % DESIGN_SHOWCASE_DATA.length
        );
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDesignIndex]);

  useEffect(() => {
    const track = designTrackRef.current;

    if (!track) {
      return undefined;
    }

    let frameId = 0;
    let lastTimestamp = 0;
    let offset = 0;
    let sequenceWidth = 0;

    const updateSequenceWidth = () => {
      sequenceWidth = track.scrollWidth / 2;
      designSequenceWidthRef.current = sequenceWidth;

      if (sequenceWidth > 0) {
        offset = -sequenceWidth;
        designOffsetRef.current = offset;
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
    };

    const step = (timestamp: number) => {
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }

      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (sequenceWidth > 0 && !designHoveringRef.current && !designDraggingRef.current) {
        offset += delta * 0.03;

        if (offset >= 0) {
          offset = -sequenceWidth;
        }

        designOffsetRef.current = offset;
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
      } else {
        offset = designOffsetRef.current;
      }

      frameId = window.requestAnimationFrame(step);
    };

    updateSequenceWidth();
    frameId = window.requestAnimationFrame(step);

    const resizeObserver = new ResizeObserver(() => {
      updateSequenceWidth();
    });

    resizeObserver.observe(track);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollToProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const normalizeDesignOffset = (offset: number) => {
    const sequenceWidth = designSequenceWidthRef.current;

    if (sequenceWidth <= 0) {
      return offset;
    }

    let nextOffset = offset;

    while (nextOffset >= 0) {
      nextOffset -= sequenceWidth;
    }

    while (nextOffset < -sequenceWidth) {
      nextOffset += sequenceWidth;
    }

    return nextOffset;
  };

  const openDesignPreview = (index: number) => {
    if (designMovedDuringDragRef.current) {
      designMovedDuringDragRef.current = false;
      return;
    }

    setSelectedDesignIndex(index);
  };

  const showPreviousDesign = () => {
    setSelectedDesignIndex((current) =>
      current === null ? current : (current + DESIGN_SHOWCASE_DATA.length - 1) % DESIGN_SHOWCASE_DATA.length
    );
  };

  const showNextDesign = () => {
    setSelectedDesignIndex((current) =>
      current === null ? current : (current + 1) % DESIGN_SHOWCASE_DATA.length
    );
  };

  const activeDesignItem = selectedDesignIndex !== null ? DESIGN_SHOWCASE_DATA[selectedDesignIndex] : null;

  const handleDesignPointerEnter = () => {
    designHoveringRef.current = true;
  };

  const handleDesignPointerLeave = () => {
    if (!designDraggingRef.current) {
      designHoveringRef.current = false;
    }
  };

  const handleDesignPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    designDraggingRef.current = true;
    designHoveringRef.current = true;
    designMovedDuringDragRef.current = false;
    designDragStartXRef.current = event.clientX;
    designDragStartOffsetRef.current = designOffsetRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDesignPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!designDraggingRef.current) {
      return;
    }

    const deltaX = event.clientX - designDragStartXRef.current;

    if (Math.abs(deltaX) > 6) {
      designMovedDuringDragRef.current = true;
    }

    const nextOffset = normalizeDesignOffset(designDragStartOffsetRef.current + deltaX);
    designOffsetRef.current = nextOffset;

    if (designTrackRef.current) {
      designTrackRef.current.style.transform = `translate3d(${nextOffset}px, 0, 0)`;
    }
  };

  const handleDesignPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    designDraggingRef.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);

    if (!event.currentTarget.matches(":hover")) {
      designHoveringRef.current = false;
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-brand-pink/30">
      <div className="grid-container"><div className="grid-lines"></div></div>
      <div className="bg-glow-container" aria-hidden="true"></div>

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-8 py-6 relative z-50">
        <div className="relative w-12 h-12 animate-hero opacity-0">
          <Image src={isDark ? "/logo.svg" : "/logo-dark.svg"} alt="logo" fill className="object-contain" />
        </div>
        <button onClick={() => setIsDark(!isDark)} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all animate-hero opacity-0">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center">
        <main className="relative flex flex-col items-center justify-center pt-10 pb-32 px-6 text-center z-10">
          <a href="https://www.linkedin.com/in/charlenefernandez327/" target="_blank" className="animate-hero opacity-0">
            <div className="name-badge hover:border-brand-pink transition-colors cursor-pointer">
              <span className="font-bold">Charlene Fernandez :</span>
              <span className="text-zinc-500">Forward Deployed Engineer &amp; Full-Stack Dev</span>
              <ChevronRight size={14} className="ml-1 text-zinc-400" />
            </div>
          </a>

          <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-[1.1] max-w-5xl mb-8 animate-hero opacity-0">
            To develop the world <br />
            <span className="text-zinc-400 dark:text-zinc-600">a little more </span>
            <span className="text-brand-pink">colorful than the other.</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mb-12 leading-relaxed animate-hero opacity-0">
            Forward Deployed Engineer and Artist with 3+ years of experience bridging
            client workflows, UI/UX prototyping, and full-stack software deployment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-hero opacity-0">
            <a href="mailto:charlenejuanfernandez@gmail.com">
              <button className="bg-brand-pink text-black font-bold px-10 py-4 rounded-xl hover:opacity-90 transition-all hover:scale-105 active:scale-95">
                <div className="flex items-center gap-2"><Mail size={18}/> Email</div>
              </button>
            </a>
            <button onClick={scrollToProjects} className="btn-portfolio">
              See Portfolio
            </button>
          </div>
        </main>
      </section>

      {/* PORTFOLIO DETAIL SECTION */}
      <section ref={portfolioRef} className="section-ambient-bg py-24 px-6 border-t border-white/5">
        <div className="section-grid-overlay"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-10 mb-20 portfolio-card-animate opacity-0">
            <Image src="/me.jpg" alt="Charlene" width={200} height={200} className="w-52 h-52 rounded-2xl object-cover" />
            <div className="text-center md:text-left">
              <h2 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">Charlene Fernandez</h2>
              <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-500 mb-6">
                <MapPin size={18} /> <span>Bulacan, Philippines</span>
              </div>
              <div className="flex gap-3 justify-center md:justify-start">
                <a href="mailto:charlenejuanfernandez@gmail.com"><button className="p-3 rounded-xl bg-brand-pink text-black hover:scale-110 transition-transform"><Mail size={20}/></button></a>
                <a href="https://www.linkedin.com/in/charlenefernandez327/" target="_blank"><button className="p-3 rounded-xl bg-[#2E2E2E] text-white hover:scale-110 transition-transform"><Linkedin size={20}/></button></a>
                <a href="https://github.com/tsayinnnn" target="_blank"><button className="p-3 rounded-xl bg-brand-pink/10 border border-brand-pink/20 text-brand-pink hover:scale-110 transition-transform"><Github size={20}/></button></a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="portfolio-card portfolio-card-animate opacity-0">
                <div className="flex items-center gap-2 mb-6 font-bold uppercase tracking-widest text-[10px] text-zinc-500">
                  <Layout size={14} /> <span>About</span>
                </div>
                <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                 Forward Deployed Engineer and Full-Stack Developer bridging client workflows and production software. Since 2023, I have partnered directly with founders and stakeholders to scope requirements, iterate on UI/UX mockups in real time, and ship end-to-end web applications, e-commerce systems, and custom integrations—blending engineering precision with an artist&apos;s eye for design.
                </p>
              </div>

              <div className="portfolio-card portfolio-card-animate opacity-0">
                <div className="flex items-center gap-2 mb-8 font-bold uppercase tracking-widest text-[10px] text-zinc-500">
                  <Settings size={14} /> <span>Skills</span>
                </div>
                <div className="space-y-8">
                  {SKILLS_DATA.map((group, idx) => (
                    <div key={idx}>
                      <h4 className="text-sm font-bold mb-4">{group.category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill, i) => (
                          <span key={i} className="skill-tag text-xs">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="portfolio-card portfolio-card-animate opacity-0 h-full">
                <div className="flex items-center gap-2 mb-10 font-bold uppercase tracking-widest text-[10px] text-zinc-500">
                  <Briefcase size={14} /> <span>Experience</span>
                </div>
                <div className="relative ml-2 space-y-12">
                  <div className="timeline-line"></div>
                  {EXPERIENCE_DATA.map((item, idx) => (
                    <div key={idx} className="relative pl-10">
                      <div className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-zinc-500 z-10 ${item.active ? 'bg-brand-pink border-brand-pink' : 'bg-transparent'}`}></div>
                      <div>
                        <h4 className="text-sm font-bold mb-1">{item.role}</h4>
                        <p className="text-[10px] text-zinc-500">{item.company}</p>
                        <span className="px-2 py-0.5 rounded-full border border-zinc-500/30 text-[10px] font-bold text-zinc-400 inline-block mt-2">{item.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="portfolio-card portfolio-card-animate opacity-0">
                <div className="flex items-center gap-2 mb-8 font-bold uppercase tracking-widest text-[10px] text-zinc-500">
                  <GraduationCap size={14} /> <span>Certifications</span>
                </div>
                <div className="grid gap-3">
                  {CERTIFICATIONS_DATA.map((cert, i) => (
                    <div key={i} className="cert-item">
                      <h5 className="text-sm font-bold">{cert.title}</h5>
                      <p className="text-[10px] text-zinc-500">{cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="portfolio-card portfolio-card-animate opacity-0">
                <div className="flex items-center gap-2 mb-8 font-bold uppercase tracking-widest text-[10px] text-zinc-500">
                  <Award size={14} /> <span>Awards and Seminars</span>
                </div>
                <div className="grid gap-3">
                  {AWARDS_DATA.map((award, i) => (
                    <div key={i} className="cert-item">
                      <h5 className="text-sm font-bold">{award.title}</h5>
                      <p className="text-[10px] text-zinc-500">{award.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW PROJECTS SECTION */}
      <section ref={projectsRef} className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 portfolio-card-animate opacity-0">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              Recent <span className="text-brand-pink">Projects</span>
            </h2>
            <p className="text-zinc-500 text-sm mt-2">Software Development</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS_DATA.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-3xl bg-zinc-900/50 border border-white/10 aspect-video portfolio-card-animate opacity-0 block hover:-translate-y-3 transition-transform duration-300"
              >
                <Image
                  src={isDark ? project.darkImg : project.lightImg}
                  alt={project.title}
                  fill
                  className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tighter">{project.title}</h3>
                      <p className="text-brand-pink text-xs font-bold uppercase tracking-widest mt-1">{project.category}</p>
                    </div>
                    <div className="bg-white/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <ExternalLink size={18} className="text-white" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          
          </div>
          <div className="mt-16 portfolio-card-animate opacity-0">
            <div className="design-marquee">
              <div
                className="design-marquee__board"
                onPointerEnter={handleDesignPointerEnter}
                onPointerLeave={handleDesignPointerLeave}
              >
                <div className="design-marquee__header">
                  <div>
                    <p className="design-marquee__eyebrow">DESIGN <span>Projects</span></p>
                    <p className="design-marquee__subtitle">UI/UX and Graphic Design</p>
                  </div>

                  <a
                    href={DESIGN_PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="design-marquee__cta"
                    aria-label="Open the full design portfolio"
                  >
                    <FolderOpen size={18} />
                  </a>
                </div>

                <div
                  className="design-marquee__viewport"
                  onPointerDown={handleDesignPointerDown}
                  onPointerMove={handleDesignPointerMove}
                  onPointerUp={handleDesignPointerUp}
                  onPointerCancel={handleDesignPointerUp}
                >
                  <div className="design-marquee__fade design-marquee__fade--left" aria-hidden="true"></div>
                  <div className="design-marquee__fade design-marquee__fade--right" aria-hidden="true"></div>

                  <div ref={designTrackRef} className="design-marquee__track">
                    {[0, 1].map((copyIndex) => (
                      DESIGN_MARQUEE_PANELS.map((panel, panelIndex) => (
                        <div
                          key={`${copyIndex}-${panelIndex}`}
                          className="design-marquee__panel"
                          aria-hidden={copyIndex === 1}
                        >
                          {panel.map((item) => (
                            <button
                              key={`${copyIndex}-${item.slotKey}`}
                              type="button"
                              className={`design-marquee__card group ${item.layoutClass}`}
                              aria-label={item.label}
                              onClick={() => openDesignPreview(item.index)}
                            >
                              <Image
                                src={item.image}
                                alt=""
                                fill
                                sizes="(max-width: 768px) 70vw, 24vw"
                                quality={60}
                                loading="lazy"
                                className="object-cover"
                              />
                              <span className="design-marquee__card-badge">
                                <ArrowUpRight size={16} />
                              </span>
                            </button>
                          ))}
                        </div>
                      ))
                    ))}
                  </div>
                </div>

                <div className="design-marquee__footer">
                  {DESIGN_TOOLBELT.map((tool) => {
                    const Icon = tool.icon;

                    return (
                      <div
                        key={tool.label}
                        className="design-marquee__icon"
                        aria-label={tool.label}
                        title={tool.label}
                      >
                        <Icon size={18} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {activeDesignItem && (
        <div
          className="design-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Design preview"
          onClick={() => setSelectedDesignIndex(null)}
        >
          <div className="design-modal__panel" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="design-modal__close"
              onClick={() => setSelectedDesignIndex(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="design-modal__nav design-modal__nav--left"
              onClick={showPreviousDesign}
              aria-label="Show previous image"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="design-modal__media">
              <Image
                src={activeDesignItem.image}
                alt={activeDesignItem.label}
                fill
                sizes="90vw"
                quality={60}
                className="object-contain"
              />
            </div>

            <button
              type="button"
              className="design-modal__nav design-modal__nav--right"
              onClick={showNextDesign}
              aria-label="Show next image"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
