import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Circle,
  Code2,
  ExternalLink,
  FileDown,
  Github,
  GraduationCap,
  MapPin,
  Menu,
  MoveUpRight,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROFILE,
  RESUME_PROJECTS,
  SKILL_GROUPS,
} from './data/portfolio';

const navItems = [
  { id: 'work', label: 'Selected work' },
  { id: 'about', label: 'About me' },
  { id: 'skills', label: 'Toolkit' },
];

const marqueeItems = [
  'Human-first frontend',
  'AI-assisted builds',
  'Mathematical thinking',
  'Lagos, Nigeria',
  'Shipping live products',
  'Curiosity by default',
];

const timeZone = 'Africa/Lagos';

function useLagosClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-NG', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(
        new Date().toLocaleTimeString('en-NG', {
          timeZone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      );
    }, 15_000);

    return () => window.clearInterval(interval);
  }, []);

  return time;
}

function PulseDot({ className = '' }: { className?: string }) {
  return <span className={`relative flex size-2 ${className}`}><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" /><span className="relative inline-flex size-2 rounded-full bg-current" /></span>;
}

function Header() {
  const clock = useLagosClock();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-white/[0.07] bg-[#0b0b0a]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[7.2%]">
        <a href="#top" className="group flex items-center gap-3.5" aria-label="Divine Ohiri home">
          <div className="flex size-9 items-center justify-center rounded-[11px] border border-white/15 bg-white/[0.04] font-serif-display text-lg italic leading-none text-[#68A9FF] transition-colors group-hover:border-[#68A9FF]/50">do</div>
          <div className="leading-tight">
            <span className="block text-[12px] font-semibold tracking-[.035em] text-[#F4F0EA]">Divine Ohiri</span>
            <span className="mt-1 block font-mono-tech text-[8px] uppercase tracking-[.17em] text-[#77756F]">Builds with intent</span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item, i) => (
            <a key={item.id} className={`text-[11px] transition-colors hover:text-[#F4F0EA] ${i === 0 ? 'text-[#d1cdc5]' : 'text-[#87857f]'}`} href={`#${item.id}`}>
              <span className="mr-1.5 font-mono-tech text-[9px] text-[#55544f]">0{i + 1}</span> {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <span className="flex items-center gap-2 border-r border-white/10 pr-5 font-mono-tech text-[10px] tabular-nums text-[#8a8982]"><Circle size={6} fill="currentColor" strokeWidth={0} className="text-[#68A9FF]" />{clock} <span className="text-[#585750]">WAT</span></span>
          <a href={`mailto:${PROFILE.email}`} className="group flex items-center gap-2 rounded-full border border-[#68A9FF]/40 bg-[#68A9FF]/[0.07] px-4 py-2 text-[11px] font-medium text-[#8CC3FF] transition-all hover:bg-[#68A9FF]/15 hover:text-[#C2E2FF]">
            Let's talk <MoveUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden">
          {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </div>

      {open && <nav className="border-t border-white/[0.07] bg-[#0b0b0a] px-5 py-5 md:hidden" aria-label="Mobile navigation">
        <div className="flex flex-col gap-5">
          {navItems.map((item) => <a key={item.id} onClick={() => setOpen(false)} className="text-[14px] text-[#d1cdc5]" href={`#${item.id}`}>{item.label} <span className="float-right text-[#73716c]">↗</span></a>)}
          <a className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-[#68A9FF] px-4 py-2.5 text-[12px] font-semibold text-[#07101d]" href={`mailto:${PROFILE.email}`}>Start a conversation <ArrowRight size={14} /></a>
        </div>
      </nav>}
    </header>
  );
}

function Ticker() {
  const list = [...marqueeItems, ...marqueeItems];
  return (
    <div aria-label="Builds with intent, AI-assisted builds, mathematical thinking, Lagos Nigeria" className="overflow-hidden border-y border-white/[0.06] bg-[#0e0e0d] py-3.5">
      <div className="animate-marquee gap-7 sm:gap-8" aria-hidden="true">
        {list.map((item, index) => (
          <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-7 sm:gap-8">
            <span className="font-mono-tech text-[9px] uppercase tracking-[.18em] text-[#88867f] sm:text-[10px]">{item}</span>
            <Sparkles size={12} strokeWidth={1} className="text-[#68A9FF]/75" />
          </span>
        ))}
      </div>
    </div>
  );
}

function StatMini({ number, label }: { number: string; label: string }) {
  return <div className="flex flex-col gap-1 border-l border-white/[0.12] pl-4 sm:pl-5"><span className="font-serif-display text-[22px] leading-none text-[#f1ede6]">{number}</span><span className="font-mono-tech text-[8px] uppercase tracking-[.12em] text-[#77756e]">{label}</span></div>;
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const updatePointer = (event: React.MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({ x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height });
  };

  return (
    <section id="top" ref={heroRef} onMouseMove={updatePointer} className="relative isolate flex min-h-[775px] items-center overflow-hidden border-b border-white/[0.08] bg-[linear-gradient(125deg,#05080f_0%,#0b0b0a_48%,#101a2b_100%)] pt-[68px] md:min-h-[790px] lg:min-h-[820px]">
      <div className="subtle-grid absolute inset-0 -z-30 opacity-30" />
      <div className="pointer-events-none absolute -left-[23rem] top-[6rem] -z-20 size-[820px] rounded-full bg-[radial-gradient(circle,rgba(37,99,178,0.2)_0%,rgba(37,99,178,0.08)_35%,transparent_69%)]" />
      <div className="pointer-events-none absolute -right-[30%] top-[12rem] -z-20 size-[820px] rounded-full bg-[radial-gradient(circle,rgba(76,133,201,0.12)_0%,rgba(76,133,201,0.05)_41%,transparent_70%)]" style={{ transform: `translate(${(pointer.x - 0.5) * -14}px, ${(pointer.y - 0.5) * 14}px)` }} />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 -z-10 h-36 bg-gradient-to-t from-[#0b0b0a] to-transparent" />

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-[90px] lg:grid-cols-[1.18fr_.82fr] lg:gap-12 lg:px-[7.2%] lg:py-24 xl:gap-20">
        <div className="relative z-10">
          <div className="mb-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#68A9FF]/25 bg-[#68A9FF]/[0.065] px-3.5 py-2 text-[9px] font-medium uppercase tracking-[.12em] text-[#9CCBFF] sm:text-[10px]"><PulseDot className="text-[#68A9FF]" /> <span>Currently crafting</span></div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9px] text-[#8b8981] sm:text-[10px]"><MapPin size={11} className="text-[#77756F]" /> {PROFILE.location}</span>
          </div>

          <p className="mb-3.5 text-center font-mono-tech text-[10px] uppercase tracking-[.20em] text-[#929088] sm:text-[11px]">Independent digital maker &amp; developer</p>
          <h1 className="mx-auto max-w-[750px] text-center text-[clamp(3.6rem,8.45vw,7.5rem)] font-normal leading-[.88] tracking-[-.057em] text-[#F4F0EA]">
            Curious by <span className="gradient-ink font-serif-display italic">nature.</span><br />
            <span className="font-serif-display italic font-normal text-[#cec6bb]">Builder</span> by <span className="relative inline-block font-serif-display italic text-[#8CC3FF] after:absolute after:-bottom-2 after:left-[.08em] after:right-[.08em] after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-[#68A9FF]/90 after:to-transparent after:content-['']">instinct.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[550px] text-center text-[14px] leading-[1.95] text-[#aaa79f] sm:text-[15px]">I&apos;m <span className="font-semibold text-[#E6E1D9]">{PROFILE.name}</span> — a Computer Science student and AI-assisted builder turning interesting problems into <span className="text-[#e0dbd2]">real, live products.</span></p>
          <p className="mx-auto mt-2.5 max-w-[515px] text-center text-[12px] leading-[1.85] text-[#8e96a3]">Front-end engineering meets mathematical thinking. I like interfaces with soul, tools that earn their keep, and new problems just unfamiliar enough to be interesting.</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#work" className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#68A9FF] px-5 text-[11px] font-semibold text-[#07101d] transition-all hover:-translate-y-0.5 hover:bg-[#8CC3FF]">Explore my work <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></a>
            <a href={PROFILE.resumePath} download="Divine-Ohiri-Resume.pdf" className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-white/[0.14] px-4 text-[11px] font-medium text-[#d0ccc4] transition-all hover:border-white/35 hover:bg-white/[0.04]"><FileDown size={14} className="text-[#aaa79f]" /> Download resume <ArrowDown size={12} className="text-[#77756f] transition-transform group-hover:translate-y-0.5" /></a>
          </div>

          <div className="mt-9 grid max-w-[470px] grid-cols-3 gap-3 border-t border-white/[0.10] pt-5 sm:gap-5">
            <StatMini number="03+" label="Products shipped" />
            <StatMini number="24" label="Cognitive challenges" />
            <StatMini number="08" label="Thinking domains" />
          </div>
        </div>

        <HeroPanel />
      </div>

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono-tech text-[8px] uppercase tracking-[.16em] text-[#686761] sm:flex"><span className="h-px w-8 bg-[#686761]/60" /> Scroll to explore <span className="h-px w-8 bg-[#686761]/60" /></div>
      <div className="absolute bottom-8 right-8 hidden rotate-[-90deg] font-mono-tech text-[8px] uppercase tracking-[.16em] text-[#595851] 2xl:block">36.01° E · 6.52° N</div>
    </section>
  );
}

function HeroPanel() {
  return (
    <div className="relative mx-auto w-full max-w-[510px] lg:max-w-none">
      <div aria-hidden="true" className="absolute -inset-7 rounded-[40px] bg-[radial-gradient(ellipse_at_45%_55%,rgba(57,124,214,0.16)_0%,transparent_69%)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[16px] border border-white/[0.11] bg-[#111110]/90 shadow-[0_35px_100px_-48px_rgba(68,139,230,0.28)]">
        <div className="flex h-[44px] items-center justify-between border-b border-white/[0.08] px-4 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-[#ee6a5f]/75" /><i className="size-2 rounded-full bg-[#e6b551]/75" /><i className="size-2 rounded-full bg-[#62c554]/75" /></div>
          <span className="font-mono-tech text-[8px] tracking-[.05em] text-[#77756f] sm:text-[9px]">divine-ohiri / builder-profile.ts</span>
          <Code2 size={13} className="text-[#77756f]" />
        </div>
        <div className="px-4 pb-3.5 pt-4 sm:px-6 sm:pb-5 sm:pt-5">
          <div className="font-mono-tech text-[9px] leading-[1.9] sm:text-[10px]">
            <div><span className="text-[#C792EA]">const</span> <span className="text-[#82AAFF]">developer</span> <span className="text-[#85817c]">=</span> <span className="text-[#F78C6C]">&#123;</span></div>
            <div className="pl-4"><span className="text-[#C3E88D]">name</span><span className="text-[#c792ea]">:</span> <span className="text-[#ecc48d]">&apos;Divine Ohiri&apos;</span>,</div>
            <div className="pl-4"><span className="text-[#C3E88D]">learning</span><span className="text-[#c792ea]">:</span> <span className="text-[#ecc48d]">&apos;always&apos;</span>,</div>
            <div className="pl-4"><span className="text-[#C3E88D]">university</span><span className="text-[#c792ea]">:</span> <span className="text-[#ecc48d]">&apos;Mountain Top University&apos;</span>,</div>
            <div className="pl-4"><span className="text-[#C3E88D]">focus</span><span className="text-[#c792ea]">:</span> [<span className="text-[#ecc48d]">&apos;AI&apos;</span>, <span className="text-[#ecc48d]">&apos;Front-end&apos;</span>],</div>
            <div className="pl-4"><span className="text-[#C3E88D]">mindset</span><span className="text-[#c792ea]">:</span> <span className="text-[#ecc48d]">&apos;ship, then refine&apos;</span>,</div>
            <div><span className="text-[#F78C6C]">&#125;</span>;</div>
          </div>

          <div className="my-4 border-t border-white/[0.08] sm:my-5" />
          <div className="grid grid-cols-2 gap-3.5 sm:gap-x-6 sm:gap-y-4">
            <CodeTile symbol="✳" title="Frontend" lines={['HTML · CSS', 'JavaScript · TypeScript']} accent="#7dd3fc" />
            <CodeTile symbol="◈" title="AI / No-code" lines={['Prompt craft', 'AI-assisted builds']} accent="#8abaff" />
            <CodeTile symbol="∑" title="Mathematics" lines={['Pattern logic', 'Analytical thinking']} accent="#cf8d72" />
            <CodeTile symbol="↗" title="Live products" lines={['GitHub → Vercel', 'From idea to deploy']} accent="#b4b4a0" />
          </div>

          <div className="my-4 border-t border-white/[0.08] sm:my-5" />
          <div className="flex flex-wrap items-center justify-between gap-y-3">
            <div className="flex items-center gap-2 font-mono-tech text-[8px] text-[#aaa79e] sm:text-[9px]"><PulseDot className="text-[#86bd8b]" /><span>OPEN TO THE RIGHT NEXT STEP</span></div>
            <div className="flex items-center gap-1.5 font-mono-tech text-[8px] text-[#77756f] sm:text-[9px]"><MapPin size={10} /> NIGERIA</div>
          </div>
        </div>
        <div className="flex h-[33px] items-center justify-between border-t border-white/[0.07] bg-white/[0.018] px-4 font-mono-tech text-[8px] text-[#65635d] sm:px-6">
          <span>↯ curious_mind.run()</span><span>UTF-8 &nbsp; · &nbsp; LF</span>
        </div>
      </div>

      <div className="absolute -bottom-[19px] left-5 z-10 flex items-center gap-2.5 rounded-full border border-white/[0.10] bg-[#141312] px-3 py-2 shadow-xl sm:-left-7 sm:px-3.5">
        <div className="flex size-[27px] items-center justify-center rounded-full bg-[#4F91E6]/15 text-[11px] text-[#9CCBFF]">✳</div>
        <div><span className="block text-[9px] font-medium leading-tight text-[#e2dcd4]">Mountain Top University</span><span className="mt-0.5 block font-mono-tech text-[7px] uppercase tracking-[.08em] text-[#76736c]">Maths &amp; Computer Science</span></div>
        <GraduationCap size={13} className="ml-1 text-[#a6a299]" />
      </div>

      <div className="absolute -right-1 -top-4 z-10 flex items-center gap-2 rounded-full border border-white/[0.10] bg-[#141312] px-3 py-2 shadow-xl sm:-right-3 sm:-top-4"><span className="font-serif-display text-[16px] italic text-[#68A9FF]">idea</span><ArrowRight size={12} className="text-[#88847b]"/><span className="font-mono-tech text-[8px] text-[#aaa69d]">.ship()</span><Zap size={12} fill="#68A9FF" strokeWidth={0} className="ml-0.5 text-[#68A9FF]" /></div>
    </div>
  );
}

function CodeTile({ symbol, title, lines, accent }: { symbol: string; title: string; lines: string[]; accent: string }) {
  return <div className="group flex gap-2.5 sm:gap-3">
    <span className="mt-0.5 flex size-[24px] shrink-0 items-center justify-center rounded-md border border-white/[0.09] bg-white/[0.025] text-[12px]" style={{ color: accent }}>{symbol}</span>
    <div>
      <span className="block text-[9px] font-medium text-[#ddd8d0] sm:text-[10px]">{title}</span>
      {lines.map((line) => <span key={line} className="mt-1 block font-mono-tech text-[7px] leading-[1.4] text-[#77756f] sm:text-[8px]">{line}</span>)}
    </div>
  </div>;
}

function SectionEyebrow({ index, children, aside }: { index: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return <div className="mb-[19px] flex flex-wrap items-center gap-3 font-mono-tech text-[9px] uppercase tracking-[.16em] text-[#96938b]"><span className="text-[#68A9FF]">{index}</span><span className="h-px w-6 bg-[#68A9FF]/40" />{children}{aside && <span className="ml-auto text-[8px] tracking-[.11em] text-[#77756f] sm:text-[9px]">{aside}</span>}</div>;
}

function SectionHeading({ accent, children, description }: { accent: string; children: React.ReactNode; description: string }) {
  return <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:mb-12 lg:mb-14">
    <h2 className="font-serif-display text-[clamp(2.8rem,6vw,5.1rem)] leading-[.96] tracking-[-.035em] text-[#f1ede6]">{accent} <span className="gradient-ink italic">{children}</span></h2>
    <p className="max-w-[520px] pb-1 text-[11px] leading-[1.85] text-[#908d86] sm:text-[12px]">{description}</p>
  </div>;
}

function ProjectGallery() {
  return (
    <section id="work" className="scroll-mt-[68px] border-b border-white/[0.08] bg-[#0c0c0b]">
      <div className="mx-auto max-w-[1440px] px-5 py-[78px] sm:px-8 sm:py-24 lg:px-[7.2%] lg:py-[110px]">
        <SectionEyebrow index="01">SELECTED WORK <span className="text-[#5c5a54]">/ 2024—26</span><span className="ml-auto rounded-full border border-white/[0.08] px-2.5 py-1 text-[8px] tracking-[.1em] text-[#7e7b73]">03 DEPLOYED PROJECTS</span></SectionEyebrow>
        <SectionHeading accent="A few things" description="A curated look at products I’ve designed and shipped. Every one began as a question worth answering—and ended up live on the web.">I&apos;ve built.</SectionHeading>
        <div className="space-y-5 sm:space-y-7">
          {FEATURED_PROJECTS.map((project, i) => <FeaturedProjectCard key={project.id} project={project} reverse={i === 1} />)}
        </div>
      </div>
      <Ticker />
    </section>
  );
}

function FeaturedProjectCard({ project, reverse }: { project: (typeof FEATURED_PROJECTS)[number]; reverse: boolean }) {
  return (
    <article className={`group relative overflow-hidden rounded-[15px] border border-white/[0.09] bg-[#10100f] transition-all duration-300 hover:border-white/[0.15] hover:bg-[#111110] ${reverse ? 'lg:[&>.project-grid]:grid-cols-[.92fr_1.08fr]' : ''}`}>
      <div className="project-grid grid min-h-[300px] lg:grid-cols-[1.08fr_.92fr]">
        <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} live project`} className={`relative block min-h-[235px] overflow-hidden bg-[#141311] sm:min-h-[290px] lg:min-h-[370px] ${reverse ? 'lg:order-last' : ''}`}>
          <img src={project.image} alt={`Visual showcase for ${project.title}`} className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/20" />
          <div className="absolute left-4 top-4 flex items-center gap-2.5 sm:left-5 sm:top-5">
            <span className="flex size-[29px] items-center justify-center rounded-full border border-white/20 bg-black/25 font-mono-tech text-[9px] text-white/90 backdrop-blur">{project.index}</span>
            <span className="rounded-full border border-white/[.17] bg-black/20 px-3 py-1.5 font-mono-tech text-[8px] uppercase tracking-[.13em] text-white/90 backdrop-blur">{project.category}</span>
          </div>
          <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 font-mono-tech text-[8px] text-white/80 backdrop-blur">LIVE PRODUCT <span className="ml-1.5 text-[#a8d4ad]">●</span></span>
          <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-[#68A9FF] group-hover:text-[#1c130d]"><ExternalLink size={15} /></span>
        </a>
        <div className="flex flex-col px-5 py-6 sm:px-7 sm:py-7 lg:p-8 xl:px-10 xl:py-9">
          <div className="flex items-center gap-2 font-mono-tech text-[8px] uppercase tracking-[.14em] text-[#8a8780]"><span className="size-1.5 rounded-full" style={{ backgroundColor: project.accent }} /> PROJECT 0{project.index}</div>
          <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
            <div><h3 className="font-serif-display text-[35px] leading-none tracking-[-.02em] text-[#f0ece5] sm:text-[39px] lg:text-[42px]">{project.title}</h3><p className="mt-2 text-[10px] leading-relaxed text-[#9c9992] sm:text-[11px]">{project.subtitle}</p></div>
            <a href={project.liveUrl} aria-label={`Open ${project.title} in a new tab`} target="_blank" rel="noreferrer" className="group/link mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-[#aaa69d] transition-all hover:border-[#68A9FF]/50 hover:text-[#68A9FF]"><ArrowUpRight size={15} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" /></a>
          </div>
          <p className="mt-4 max-w-[510px] text-[11px] leading-[1.9] text-[#aaa79f] sm:mt-5 sm:text-[12px]">{project.summary}</p>
          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-white/[0.08] py-3 sm:mt-5 sm:gap-4 sm:py-4">
            {project.metrics.map((metric) => <div key={metric.label}><span className="block font-serif-display text-[18px] leading-none text-[#e3dcd1] sm:text-[20px]">{metric.value}</span><span className="mt-1.5 block font-mono-tech text-[7px] uppercase tracking-[.09em] text-[#79766e] sm:text-[8px]">{metric.label}</span></div>)}
          </div>
          <p className="mt-4 text-[10px] leading-[1.85] text-[#87847e] sm:text-[11px]">{project.problemAndCraft}</p>
          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
            {project.stack.map((tech) => <span key={tech} className="rounded-full border border-white/[0.09] px-2.5 py-1.5 text-[8px] text-[#aaa69e] sm:text-[9px]">{tech}</span>)}
          </div>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 border-b border-[#68A9FF]/45 pb-1 font-mono-tech text-[9px] uppercase tracking-[.11em] text-[#9CCBFF] transition-colors hover:border-[#68A9FF] hover:text-[#C8E5FF]">
            See it in action <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </article>
  );
}

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-[68px] border-b border-white/[0.08] bg-[#0b0b0a]">
      <div className="mx-auto max-w-[1440px] px-5 py-[78px] sm:px-8 sm:py-24 lg:px-[7.2%] lg:py-[110px]">
        <SectionEyebrow index="02">THE PERSON BEHIND THE PIXELS <span className="text-[#5c5a54]">/ MY STORY</span></SectionEyebrow>
        <SectionHeading accent="More than code." description="I like a tricky problem, a well-made cup of coffee, and the feeling of taking something from a rough thought to a thing a real person can use.">That&apos;s the idea.</SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[.96fr_1.04fr] lg:gap-[9%]">
          <div>
            <div className="relative overflow-hidden rounded-[13px] border border-white/[0.09] bg-[#10100f] p-6 sm:p-8 lg:p-9">
              <div className="absolute -right-[70px] -top-[85px] size-[215px] rounded-full border border-[#68A9FF]/[.08]" /><div className="absolute -right-[43px] -top-[57px] size-[160px] rounded-full border border-[#68A9FF]/[.12]" />
              <div className="relative font-mono-tech text-[8px] uppercase tracking-[.13em] text-[#85827b]">A LITTLE ABOUT ME <span className="ml-2 text-[#68A9FF]">✳</span></div>
              <p className="relative mt-7 font-serif-display text-[30px] leading-[1.29] tracking-[-.015em] text-[#e8e3db] sm:text-[34px] lg:text-[36px]">I&apos;m a developer at the intersection of <span className="italic text-[#8FC2FF]">curiosity</span>, mathematics, and the belief that the web can do more.</p>
              <p className="relative mt-5 max-w-[500px] text-[11px] leading-[2] text-[#a09d95] sm:text-[12px]">My Computer Science studies taught me to find structure in hard problems. Building projects taught me something just as important: the best code starts with an actual person and a real-world need.</p>
              <p className="relative mt-3 max-w-[500px] text-[11px] leading-[2] text-[#a09d95] sm:text-[12px]">Now I blend core frontend skills with AI tooling to explore bigger ideas: a surprisingly fair brain test, a data-powered TikTok recap that respects privacy, and even a storefront that makes finding great Lagos food feel effortless. Different problems, same instinct: make something useful, make it feel good, ship it.</p>
              <div className="relative mt-8 flex flex-wrap gap-2"><span className="rounded-full border border-[#68A9FF]/20 bg-[#68A9FF]/[.055] px-3 py-1.5 font-mono-tech text-[8px] text-[#9CCBFF]">CURIOSITY, ALWAYS</span><span className="rounded-full border border-white/[.09] px-3 py-1.5 font-mono-tech text-[8px] text-[#9b9890]">BUILD → LEARN → REFINE</span></div>
            </div>

            <div className="mt-5 rounded-[13px] border border-white/[0.09] bg-[#10100f] p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono-tech text-[8px] uppercase tracking-[.13em] text-[#85827b]"><GraduationCap size={14} className="text-[#68A9FF]" /> IN CLASS &amp; IN PRACTICE</div>
              <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div><p className="font-serif-display text-[23px] leading-tight text-[#e7e1d8]">{PROFILE.education.institution}</p><p className="mt-1.5 text-[10px] text-[#a5a198]">{PROFILE.education.degree}</p></div>
                <span className="w-fit rounded-full border border-white/[.09] px-3 py-1.5 font-mono-tech text-[8px] text-[#9a978f]">{PROFILE.education.status}</span>
              </div>
              <p className="mt-4 text-[9px] leading-[1.8] text-[#77756e]">Analytical foundations meet applied software development—one more framework, one sharper question, one better build at a time.</p>
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.10] pb-3"><h3 className="font-serif-display text-[25px] text-[#e9e4dc]">Currently exploring</h3><span className="font-mono-tech text-[8px] uppercase tracking-[.11em] text-[#77756f]">PROJECT EXPERIENCE</span></div>
            <div className="divide-y divide-white/[0.08]">
              {RESUME_PROJECTS.map((project, i) => <ConceptCard key={project.title} project={project} index={i} />)}
            </div>

            <div className="mt-9 rounded-[12px] border border-[#68A9FF]/[.18] bg-[#68A9FF]/[.035] p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono-tech text-[8px] uppercase tracking-[.12em] text-[#9CCBFF]"><Sparkles size={13} /> WHAT I&apos;M HERE TO DO</div>
              <p className="mt-3.5 max-w-[500px] text-[11px] leading-[1.9] text-[#a5a198] sm:text-[12px]">Find thoughtful people, work on products that improve someone&apos;s day, and grow into a software developer who can own the whole journey—from a question to a polished, deployed answer.</p>
              <a href={`mailto:${PROFILE.email}`} className="mt-4 inline-flex items-center gap-2 border-b border-[#68A9FF]/40 pb-1 text-[10px] font-medium text-[#8CC3FF] transition-colors hover:text-[#C8E5FF]">Let&apos;s make something useful <ArrowRight size={12} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConceptCard({ project, index }: { project: (typeof RESUME_PROJECTS)[number]; index: number }) {
  return (
    <article className="group py-5 sm:py-[22px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex gap-3 sm:gap-4">
          <span className="mt-1 font-mono-tech text-[8px] text-[#68A9FF]/85">0{index + 1}</span>
          <div><h4 className="font-serif-display text-[20px] leading-[1.1] text-[#e5e0d8] sm:text-[21px]">{project.title}</h4><p className="mt-1.5 font-mono-tech text-[8px] uppercase tracking-[.10em] text-[#85827a]">{project.tag}</p></div>
        </div>
        <span className="font-mono-tech text-[8px] text-[#716f69]">{project.period}</span>
      </div>
      <p className="mb-0 ml-7 mt-3 text-[10px] leading-[1.85] text-[#9b9890] sm:ml-8 sm:text-[11px]">{project.summary}</p>
      <ul className="mb-0 ml-7 mt-2.5 space-y-1.5 sm:ml-8">
        {project.bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-[9px] leading-[1.75] text-[#848179] sm:text-[10px]"><span className="mt-[2px] shrink-0 text-[#78B5FF]">↳</span>{bullet}</li>)}
      </ul>
      <div className="ml-7 mt-3 flex flex-wrap gap-1.5 sm:ml-8">{project.stack.map((technology) => <span key={technology} className="rounded border border-white/[.075] bg-white/[.018] px-2 py-1 font-mono-tech text-[7px] text-[#8f8c84]">{technology}</span>)}</div>
    </article>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-[68px] border-b border-white/[0.08] bg-[#0d0d0c]">
      <div className="mx-auto max-w-[1440px] px-5 py-[78px] sm:px-8 sm:py-24 lg:px-[7.2%] lg:py-[100px]">
        <SectionEyebrow index="03">MY TOOLKIT <span className="text-[#5c5a54]">/ TOOLS, NOT LABELS</span></SectionEyebrow>
        <SectionHeading accent="Flexible toolkit." description="I reach for the right tools for the job—keeping fundamentals sharp and the learning curve alive.">Always learning.</SectionHeading>
        <div className="grid border-l border-t border-white/[.08] sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => <article key={group.category} className="group border-b border-r border-white/[.08] p-5 transition-colors hover:bg-white/[.018] sm:p-6 lg:p-8">
            <div className="flex items-center justify-between"><span className="font-mono-tech text-[8px] uppercase tracking-[.13em] text-[#68A9FF]">{group.code}</span><ArrowUpRight size={13} className="text-[#66645e] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#68A9FF]" /></div>
            <h3 className="mt-5 font-serif-display text-[26px] text-[#e9e4dc] sm:text-[29px]">{group.category}</h3>
            <p className="mt-2.5 max-w-[340px] text-[10px] leading-[1.85] text-[#908d85] sm:text-[11px]">{group.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="rounded-full border border-white/[.10] px-2.5 py-1.5 text-[8px] text-[#b3afa6] sm:text-[9px]">{item}</span>)}</div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-b border-white/[.08] bg-[#10100f]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_42%_100%,rgba(63,126,218,.19)_0%,transparent_57%)]" />
      <div className="subtle-grid absolute inset-0 -z-10 opacity-[.16]" />
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-[76px] sm:px-8 sm:py-[92px] lg:grid-cols-1 lg:items-center lg:gap-10 lg:px-[7.2%] lg:py-[110px]">
        <div className="flex flex-col items-center text-center">
          <SectionEyebrow index="04">THE NEXT CHAPTER <span className="text-[#5c5a54]">/ YOUR TURN</span></SectionEyebrow>
          <h2 className="max-w-[770px] font-serif-display text-[clamp(3.45rem,8vw,7rem)] leading-[.95] tracking-[-.04em] text-[#f0ece4]">Have a good <span className="gradient-ink italic">problem?</span></h2>
          <p className="mt-5 max-w-[510px] text-[12px] leading-[1.9] text-[#aaa69e] sm:text-[13px]">I&apos;m building my career at the intersection of people and technology. If you&apos;re working on something interesting—or want to help me grow—let&apos;s talk.</p>
          <a href={`mailto:${PROFILE.email}?subject=Let%E2%80%99s%20build%20something`} className="group mt-7 inline-flex min-h-[51px] items-center gap-3 rounded-full bg-[#68A9FF] px-6 py-3 text-[11px] font-semibold text-[#07101d] shadow-[0_8px_32px_-12px_rgba(72,139,232,.4)] transition-all hover:-translate-y-0.5 hover:bg-[#8CC3FF]">Start a conversation <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
        </div>
        <div className="mx-auto grid w-full max-w-[850px] gap-2.5 sm:grid-cols-2">
          <ContactLink href={`mailto:${PROFILE.email}`} icon={<AtSign size={15} />} label="EMAIL" value={PROFILE.email} />
          <ContactLink href="tel:+2347064400733" icon={<ArrowDownRight size={15} />} label="PHONE" value={PROFILE.phoneDisplay} />
          <ContactLink href={PROFILE.github} external icon={<Github size={15} />} label="GITHUB" value="github.com/divineohiri92" />
          <ContactLink href={PROFILE.resumePath} external icon={<FileDown size={15} />} label="RESUME" value="Full resume · PDF" />
        </div>
      </div>
    </section>
  );
}

function ContactLink({ href, icon, label, value, external = false }: { href: string; icon: React.ReactNode; label: string; value: string; external?: boolean }) {
  const isDownload = href.endsWith('.pdf');
  return (
    <a href={href} {...(external && !isDownload ? { target: '_blank', rel: 'noreferrer' } : {})} {...(isDownload ? { download: 'Divine-Ohiri-Resume.pdf' } : {})} className="group flex min-h-[58px] items-center justify-between rounded-[9px] border border-white/[.09] bg-white/[.018] px-3.5 py-2.5 transition-all hover:border-[#68A9FF]/35 hover:bg-[#68A9FF]/[.045]">
      <span className="flex items-center gap-2.5 sm:gap-3"><span className="flex size-8 items-center justify-center rounded-md border border-white/[.09] bg-white/[.025] text-[#a7c9f2] group-hover:text-[#68A9FF]">{icon}</span><span><span className="block font-mono-tech text-[7px] uppercase tracking-[.13em] text-[#77756e]">{label}</span><span className="mt-1 block max-w-[210px] break-all text-[9px] text-[#c8c3b9] sm:text-[10px]">{value}</span></span></span>
      <ArrowUpRight size={13} className="shrink-0 text-[#77756e] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#68A9FF]" />
    </a>
  );
}

function Footer() {
  const clock = useLagosClock();
  return (
    <footer className="bg-[#0b0b0a]">
      <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-8 sm:px-8 lg:px-[7.2%]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3"><div className="flex size-8 items-center justify-center rounded-[9px] border border-white/10 font-serif-display text-[16px] italic text-[#68A9FF]">do</div><span className="font-serif-display text-[18px] text-[#e6e0d7]">The work is never quite done.</span></div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[9px] text-[#817e77] sm:gap-6"><a className="transition-colors hover:text-white" href="#work">Selected work</a><a className="transition-colors hover:text-white" href="#about">About</a><a className="transition-colors hover:text-white" href="#skills">Toolkit</a><a className="transition-colors hover:text-white" href="#contact">Get in touch</a><a className="transition-colors hover:text-white" href={PROFILE.github} rel="noreferrer" target="_blank">GitHub <ArrowUpRight className="inline" size={10} /></a></div>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/[.08] pt-4 font-mono-tech text-[8px] uppercase tracking-[.09em] text-[#62605a] sm:flex-row sm:items-center"><span>© 2026 Divine Ohiri · Made with intent &amp; several cups of coffee.</span><span className="flex items-center gap-2"><span>{clock} WAT</span><span className="text-[#85827a]">·</span><span>NIGERIA</span></span></div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-50 focus:rounded focus:bg-[#68A9FF] focus:px-4 focus:py-3 focus:text-black">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <ProjectGallery />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
