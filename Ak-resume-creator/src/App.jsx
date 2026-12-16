import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  FileText,
  Download,
  Sparkles,
  Search,
  User,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  Sliders,
  Plus,
  Trash2,
  X,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Globe,
  ShieldCheck,
  Wand2,
  RotateCcw,
  Upload,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  Instagram,
  GripVertical,
  LayoutGrid,
  Edit3,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// 1. FOUNDER DETAILS & SAMPLE RESUME DATA (Only "Akash Patil" Name Used)
// ============================================================================
const FOUNDER_INFO = {
  name: 'Akash Patil',
  role: 'Software Engineer',
  email: 'akashpatil@gmail.com',
  phone: '+91 98765 43210',
  location: 'Jalgaon, Maharashtra, India',
  instagram: 'https://www.instagram.com/patil_akash__96k/',
  instagramHandle: '@patil_akash__96k',
  github: 'https://github.com/ak8990',
  githubHandle: 'github.com/ak8990',
  hackerrank: 'https://www.hackerrank.com/ak8990',
  hackerrankHandle: 'hackerrank.com/ak8990'
};

const DEFAULT_RESUME_DATA = {
  personal: {
    fullName: 'Akash Patil',
    jobTitle: 'Full Stack Software Engineer',
    email: 'akash.patil@example.com',
    phone: '+91 90000 00000',
    location: 'Pune, Maharashtra, India',
    linkedin: 'linkedin.com/in/akash-patil-sample',
    github: 'github.com/akash-patil-sample',
    website: 'akashpatil.example.com',
    photo: '',
    summary:
      'Results-driven software engineer experienced in building scalable web applications, REST APIs, and responsive user interfaces using modern JavaScript frameworks and cloud services.'
  },
  experience: [
    {
      id: 'exp-1',
      role: 'Software Engineer',
      company: 'Apex Cloud Systems',
      location: 'Bengaluru, India',
      startDate: 'Jul 2023',
      endDate: 'Present',
      bullets: [
        'Developed modular React and TypeScript dashboards used daily by internal and external teams.',
        'Optimized API queries and caching layers, reducing average response latency by 32%.',
        'Collaborated with product designers and QA engineers to ship reliable weekly releases.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Associate Software Developer',
      company: 'Nova Digital Solutions',
      location: 'Pune, India',
      startDate: 'Jun 2021',
      endDate: 'Jun 2023',
      bullets: [
        'Built reusable UI components and form workflows with clean validation and state handling.',
        'Automated unit and integration test suites in CI/CD pipelines to prevent regressions.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'National Institute of Sample Technology',
      year: '2017 - 2021',
      score: '8.7 CGPA'
    }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Cloud Task & Sprint Tracker',
      tech: 'React, Node.js, PostgreSQL, Tailwind CSS',
      link: 'github.com/akash-patil-sample/sprint-tracker',
      description:
        'Built a real-time project board with role permissions, kanban workflows, and activity logs.'
    },
    {
      id: 'proj-2',
      name: 'API Metrics Monitor',
      tech: 'TypeScript, Express, Redis',
      link: 'github.com/akash-patil-sample/api-monitor',
      description:
        'Created a lightweight service health and latency tracker with threshold alerts.'
    }
  ],
  skills: [
    'JavaScript (ES6+)',
    'TypeScript',
    'React.js',
    'Node.js',
    'REST APIs',
    'SQL & PostgreSQL',
    'Git & GitHub',
    'Tailwind CSS'
  ],
  certifications: [
    'Cloud Practitioner Foundations Certificate',
    'Modern Web & API Engineering Specialization'
  ],
  languages: ['English', 'Hindi', 'Marathi'],
  sectionOrder: ['summary', 'experience', 'education', 'projects', 'skills', 'certifications'],
  sectionVisibility: {
    summary: true,
    experience: true,
    education: true,
    projects: true,
    skills: true,
    certifications: true
  }
};

const EMPTY_RESUME_DATA = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    photo: '',
    summary: ''
  },
  experience: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
  languages: [],
  sectionOrder: ['summary', 'experience', 'education', 'projects', 'skills', 'certifications'],
  sectionVisibility: {
    summary: true,
    experience: true,
    education: true,
    projects: true,
    skills: true,
    certifications: true
  }
};

// ============================================================================
// 2. 100 TEMPLATES GENERATOR (50 PROFESSIONAL + 50 STYLISH)
// ============================================================================
const generateHundredTemplates = () => {
  const proColors = [
    ['#1e3a8a', '#eff6ff'],
    ['#0f172a', '#f8fafc'],
    ['#1d4ed8', '#dbeafe'],
    ['#065f46', '#ecfdf5'],
    ['#334155', '#f1f5f9'],
    ['#1e40af', '#eff6ff'],
    ['#115e59', '#f0fdfa'],
    ['#312e81', '#eef2ff'],
    ['#1f2937', '#f9fafb'],
    ['#075985', '#f0f9ff']
  ];

  const proLayouts = [
    'classic-top',
    'double-rule',
    'compact-bar',
    'left-bordered',
    'sidebar-left-clean',
    'sidebar-right-clean'
  ];

  const proFonts = ['font-sans', 'font-serif'];

  const proNames = [
    'Executive Corporate', 'Campus Placement Pro', 'ATS Clean Standard', 'Finance & Audit Classic',
    'Engineering Precision', 'Consulting Crisp', 'Product & Operations', 'Legal & Compliance',
    'Data & Analytics Pro', 'Government & PSU Clean', 'Architecture Structured', 'Healthcare & Research',
    'Supply Chain & Logistics', 'Enterprise Architect', 'Accountant Ledger', 'Project Manager Pro',
    'Academic & Researcher', 'Quality Assurance Crisp', 'Banking & Treasury', 'Systems Analyst Clean',
    'HR & Talent Leader', 'Sales & Growth Executive', 'DevOps & Cloud Pro', 'Security & Risk Standard',
    'Meridian Formal', 'Sterling ATS', 'Harbor Classic', 'Summit Corporate',
    'Vanguard Structured', 'Apex Executive', 'Beacon Clean', 'Atlas Formal',
    'Pinnacle Standard', 'Citadel Crisp', 'Foundry Pro', 'Keystone Classic',
    'Granite Executive', 'Monarch Structured', 'Ledger Formal', 'Criterion ATS',
    'Veritas Corporate', 'Sentinel Clean', 'Cornerstone Pro', 'Sterling Ledger',
    'Cadence Executive', 'Bespoke Formal', 'Northstar ATS', 'Signature Corporate',
    'Imperial Classic', 'Summit Final Pro'
  ];

  const stylishColors = [
    ['#4f46e5', '#eef2ff'],
    ['#e11d48', '#fff1f2'],
    ['#7c3aed', '#f5f3ff'],
    ['#0891b2', '#ecfeff'],
    ['#059669', '#ecfdf5'],
    ['#d97706', '#fffbeb'],
    ['#db2777', '#fdf2f8'],
    ['#2563eb', '#eff6ff'],
    ['#0d9488', '#f0fdfa'],
    ['#9333ea', '#faf5ff']
  ];

  const stylishLayouts = [
    'solid-banner',
    'gradient-banner',
    'dark-banner',
    'sidebar-dark-left',
    'sidebar-tinted-left',
    'sidebar-accent-right',
    'timeline-stylish',
    'cards-modern',
    'centered-line'
  ];

  const stylishFonts = ['font-sans', 'font-mono', 'font-serif'];

  const stylishNames = [
    'Royal Indigo Banner', 'Coral & Charcoal Split', 'Violet Luxe Studio', 'Cyan Wave Modern',
    'Emerald Pulse Stylish', 'Amber Spotlight', 'Magenta Creative', 'Cobalt Horizon',
    'Teal Cascade', 'Amethyst Profile', 'Midnight Banner', 'Sunset Gradient',
    'Aurora Sidebar', 'Nordic Card Grid', 'Chronicle Timeline', 'Prism Accent',
    'Velvet Header', 'Mint Breeze', 'Crimson Edge', 'Sapphire Glow',
    'Onyx Modern', 'Citrus Pop', 'Lavender Mist', 'Oceanic Banner',
    'Graphite Timeline', 'Rosewood Cards', 'Electric Indigo', 'Jade Sidebar',
    'Marigold Accent', 'Plum Horizon', 'Skyline Modern', 'Terracotta Banner',
    'Obsidian Studio', 'Aqua Pulse', 'Fuchsia Flair', 'Slate Gradient',
    'Meadow Sidebar', 'Tangerine Cards', 'Iris Timeline', 'Glacier Accent',
    'Nocturne Banner', 'Blossom Modern', 'Cobalt Pulse', 'Forest Gradient',
    'Solaris Studio', 'Orchid Sidebar', 'Lagoon Cards', 'Copper Timeline',
    'Neon Dusk Accent', 'Signature Stylish Pro'
  ];

  const templates = [];

  for (let i = 0; i < 50; i++) {
    const [accent, secondary] = proColors[i % proColors.length];
    const layout = proLayouts[i % proLayouts.length];
    const headerStyle =
      layout === 'double-rule'
        ? 'double-rule'
        : layout === 'compact-bar'
        ? 'compact-bar'
        : layout === 'left-bordered'
        ? 'left-bordered'
        : 'standard';

    templates.push({
      id: `pro-${i + 1}`,
      number: i + 1,
      name: proNames[i] || `Professional Format ${i + 1}`,
      category: 'Professional',
      tag: i % 3 === 0 ? 'ATS Friendly' : i % 3 === 1 ? 'Corporate' : 'Structured',
      description: 'Clean hierarchy with high readability for recruiters and resume screening systems.',
      accent,
      secondary,
      layout,
      headerStyle,
      font: proFonts[i % proFonts.length],
      showPhoto: i % 5 === 0
    });
  }

  for (let i = 0; i < 50; i++) {
    const [accent, secondary] = stylishColors[i % stylishColors.length];
    const layout = stylishLayouts[i % stylishLayouts.length];
    const headerStyle =
      layout === 'solid-banner'
        ? 'solid-banner'
        : layout === 'gradient-banner'
        ? 'gradient-banner'
        : layout === 'dark-banner'
        ? 'dark-banner'
        : layout === 'centered-line'
        ? 'centered-line'
        : 'standard';

    templates.push({
      id: `sty-${i + 1}`,
      number: i + 1,
      name: stylishNames[i] || `Stylish Format ${i + 1}`,
      category: 'Stylish',
      tag: i % 3 === 0 ? 'Modern UI' : i % 3 === 1 ? 'Visual Accent' : 'Portfolio Ready',
      description: 'Contemporary visual layout with accent styling, clean spacing, and optional photo support.',
      accent,
      secondary,
      layout,
      headerStyle,
      font: stylishFonts[i % stylishFonts.length],
      showPhoto: i % 2 === 0
    });
  }

  return templates;
};

const TEMPLATES = generateHundredTemplates();

// ============================================================================
// 3. RESUME RENDERER ENGINE (Supports Inline Editing & Direct Drag-and-Drop)
// ============================================================================
const ResumeDocument = ({
  data,
  template,
  customColor,
  customFont,
  fontSizeScale = 1,
  showPhotoEnabled = true,
  interactive = false,
  onUpdatePersonal,
  onUpdateExperience,
  onUpdateEducation,
  onUpdateProject,
  onReorderSections
}) => {
  const accent = customColor || template.accent;
  const secondary = template.secondary || '#f8fafc';
  const fontClass = customFont || template.font || 'font-sans';
  const [previewDragIdx, setPreviewDragIdx] = useState(null);
  const [previewOverIdx, setPreviewOverIdx] = useState(null);

  const {
    personal,
    experience,
    education,
    projects,
    skills,
    certifications,
    languages,
    sectionOrder = ['summary', 'experience', 'education', 'projects', 'skills', 'certifications'],
    sectionVisibility = {}
  } = data;

  const baseSize = `${10.5 * fontSizeScale}pt`;
  const h1Size = `${21 * fontSizeScale}pt`;
  const h2Size = `${11.5 * fontSizeScale}pt`;
  const subSize = `${10.5 * fontSizeScale}pt`;

  const isSidebarLeft =
    template.layout === 'sidebar-left-clean' ||
    template.layout === 'sidebar-dark-left' ||
    template.layout === 'sidebar-tinted-left';

  const isSidebarRight =
    template.layout === 'sidebar-right-clean' ||
    template.layout === 'sidebar-accent-right';

  const isDarkSidebar = template.layout === 'sidebar-dark-left';
  const isTintedSidebar = template.layout === 'sidebar-tinted-left' || template.layout === 'sidebar-accent-right';
  const isTimeline = template.layout === 'timeline-stylish';
  const isCards = template.layout === 'cards-modern';

  const isVisible = (key) => sectionVisibility[key] !== false;

  const editableProps = (onCommit) =>
    interactive && onCommit
      ? {
          contentEditable: true,
          suppressContentEditableWarning: true,
          onBlur: (e) => {
            const val = e.currentTarget.innerText.trim();
            onCommit(val);
          },
          onKeyDown: (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.blur();
            }
          },
          title: 'Click to edit directly',
          className:
            'outline-none rounded px-0.5 -mx-0.5 hover:bg-indigo-500/10 focus:bg-indigo-50 focus:text-slate-900 focus:ring-2 focus:ring-indigo-500/50 cursor-text transition-colors'
        }
      : {};

  const ContactItems = ({ light = false, vertical = false }) => {
    const textCol = light ? 'text-white/95' : 'text-slate-700';
    const items = [
      personal.email && { key: 'email', icon: Mail, val: personal.email },
      personal.phone && { key: 'phone', icon: Phone, val: personal.phone },
      personal.location && { key: 'location', icon: MapPin, val: personal.location },
      personal.linkedin && { key: 'linkedin', icon: Linkedin, val: personal.linkedin },
      personal.github && { key: 'github', icon: Github, val: personal.github },
      personal.website && { key: 'website', icon: Globe, val: personal.website }
    ].filter(Boolean);

    return (
      <div className={vertical ? 'flex flex-col gap-1.5 mt-2' : 'flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5'}>
        {items.map((item) => {
          const IconComp = item.icon;
          const ed = editableProps(onUpdatePersonal ? (v) => onUpdatePersonal(item.key, v) : null);
          return (
            <span key={item.key} className={`inline-flex items-center gap-1 text-[0.82em] ${textCol}`}>
              <IconComp className="w-3 h-3 shrink-0" style={{ color: light ? '#fff' : accent }} />
              <span {...ed} className={`break-all ${ed.className || ''}`}>
                {item.val}
              </span>
            </span>
          );
        })}
      </div>
    );
  };

  const SectionHeading = ({ title, light = false }) => {
    if (light) {
      return (
        <h3
          style={{ fontSize: h2Size }}
          className="font-bold uppercase tracking-wider text-white border-b border-white/30 pb-1 mb-2.5"
        >
          {title}
        </h3>
      );
    }

    if (template.headerStyle === 'double-rule') {
      return (
        <h3
          style={{ fontSize: h2Size, color: accent, borderColor: accent }}
          className="font-bold uppercase tracking-wider border-y-2 py-0.5 mb-2.5"
        >
          {title}
        </h3>
      );
    }

    if (template.headerStyle === 'compact-bar') {
      return (
        <div
          style={{ backgroundColor: secondary, borderLeft: `3.5px solid ${accent}` }}
          className="px-2.5 py-0.5 mb-2.5"
        >
          <h3 style={{ fontSize: h2Size, color: accent }} className="font-bold uppercase tracking-wider">
            {title}
          </h3>
        </div>
      );
    }

    return (
      <h3
        style={{ fontSize: h2Size, color: accent, borderColor: `${accent}45` }}
        className="font-bold uppercase tracking-wider border-b-2 pb-1 mb-2.5 flex items-center gap-2"
      >
        <span>{title}</span>
      </h3>
    );
  };

  const Avatar = ({ size = 'w-16 h-16', borderLight = false }) => {
    if (!showPhotoEnabled) return null;
    if (personal.photo) {
      return (
        <img
          src={personal.photo}
          alt={personal.fullName || 'Profile Photo'}
          className={`${size} rounded-full object-cover shrink-0 border-2 ${
            borderLight ? 'border-white/80' : ''
          }`}
          style={{ borderColor: borderLight ? undefined : accent }}
        />
      );
    }
    if (template.showPhoto) {
      const initials = (personal.fullName || 'AP')
        .split(' ')
        .filter(Boolean)
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
      return (
        <div
          className={`${size} rounded-full flex items-center justify-center font-bold text-lg shrink-0 border-2 ${
            borderLight ? 'bg-white/15 text-white border-white/60' : 'text-white'
          }`}
          style={{
            backgroundColor: borderLight ? undefined : accent,
            borderColor: borderLight ? undefined : accent
          }}
        >
          {initials || 'AP'}
        </div>
      );
    }
    return null;
  };

  const renderSectionByKey = (key, options = {}) => {
    const { light = false, pill = false, compact = false } = options;
    if (!isVisible(key)) return null;

    const orderIdx = sectionOrder.indexOf(key);
    const wrapInteractiveSection = (content) => {
      if (!interactive || orderIdx === -1) return content;
      const isDraggingThis = previewDragIdx === orderIdx;
      const isOverThis = previewOverIdx === orderIdx && previewDragIdx !== null && previewDragIdx !== orderIdx;

      return (
        <div
          key={key}
          draggable
          onDragStart={(e) => {
            setPreviewDragIdx(orderIdx);
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(orderIdx));
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (previewOverIdx !== orderIdx) setPreviewOverIdx(orderIdx);
          }}
          onDrop={(e) => {
            e.preventDefault();
            const from = previewDragIdx !== null ? previewDragIdx : Number(e.dataTransfer.getData('text/plain'));
            if (!Number.isNaN(from) && from !== orderIdx && onReorderSections) {
              onReorderSections(from, orderIdx);
            }
            setPreviewDragIdx(null);
            setPreviewOverIdx(null);
          }}
          onDragEnd={() => {
            setPreviewDragIdx(null);
            setPreviewOverIdx(null);
          }}
          className={`group/sec relative rounded-lg transition-all ${
            isDraggingThis
              ? 'opacity-50 ring-2 ring-indigo-500'
              : isOverThis
              ? 'ring-2 ring-dashed ring-indigo-500 bg-indigo-50/30'
              : 'hover:ring-1 hover:ring-indigo-300/70'
          }`}
        >
          <div
            title="Drag section up or down"
            className="opacity-0 group-hover/sec:opacity-100 transition-opacity absolute -left-5 top-0.5 w-4 h-5 rounded bg-indigo-600 text-white flex items-center justify-center cursor-grab active:cursor-grabbing shadow-sm z-10"
          >
            <GripVertical className="w-3 h-3" />
          </div>
          {content}
        </div>
      );
    };

    if (key === 'summary') {
      if (!personal.summary) return null;
      const summaryEd = editableProps(onUpdatePersonal ? (v) => onUpdatePersonal('summary', v) : null);
      return wrapInteractiveSection(
        <section
          key="summary"
          className={isCards && !light ? 'bg-slate-50 p-3.5 rounded-lg border border-slate-200 mb-4' : 'mb-4'}
        >
          <SectionHeading title="Professional Summary" light={light} />
          <p
            {...summaryEd}
            className={`text-[0.93em] leading-relaxed ${light ? 'text-white/90' : 'text-slate-700'} ${
              summaryEd.className || ''
            }`}
          >
            {personal.summary}
          </p>
        </section>
      );
    }

    if (key === 'experience') {
      if (!experience.length) return null;
      return wrapInteractiveSection(
        <section
          key="experience"
          className={isCards && !light ? 'bg-slate-50 p-3.5 rounded-lg border border-slate-200 mb-4' : 'mb-4'}
        >
          <SectionHeading title="Work Experience" light={light} />
          <div
            className={isTimeline ? 'relative pl-4 border-l-2 space-y-3.5' : 'space-y-3'}
            style={{ borderColor: light ? 'rgba(255,255,255,0.35)' : `${accent}45` }}
          >
            {experience.map((exp) => {
              const roleEd = editableProps(onUpdateExperience ? (v) => onUpdateExperience(exp.id, 'role', v) : null);
              const compEd = editableProps(onUpdateExperience ? (v) => onUpdateExperience(exp.id, 'company', v) : null);
              const locEd = editableProps(onUpdateExperience ? (v) => onUpdateExperience(exp.id, 'location', v) : null);
              return (
                <div key={exp.id} className="relative">
                  {isTimeline && (
                    <span
                      className="w-2.5 h-2.5 rounded-full absolute -left-[21px] top-1.5 ring-2 ring-white"
                      style={{ backgroundColor: light ? '#fff' : accent }}
                    />
                  )}
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <h4
                      {...roleEd}
                      style={{ fontSize: subSize }}
                      className={`font-bold ${light ? 'text-white' : 'text-slate-900'} ${roleEd.className || ''}`}
                    >
                      {exp.role}
                    </h4>
                    <span
                      className="text-[0.82em] font-semibold px-2 py-0.5 rounded"
                      style={
                        light
                          ? { color: '#fff', backgroundColor: 'rgba(255,255,255,0.15)' }
                          : { color: accent, backgroundColor: template.category === 'Stylish' ? secondary : 'transparent' }
                      }
                    >
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <div
                    className={`flex justify-between items-center text-[0.9em] font-medium mb-1 ${
                      light ? 'text-white/85' : 'text-slate-600'
                    }`}
                  >
                    <span {...compEd} className={compEd.className || ''}>
                      {exp.company}
                    </span>
                    {exp.location && (
                      <span {...locEd} className={`text-[0.85em] opacity-85 ${locEd.className || ''}`}>
                        {exp.location}
                      </span>
                    )}
                  </div>
                  {exp.bullets && exp.bullets.filter(Boolean).length > 0 && (
                    <ul
                      className={`list-disc list-outside ml-4 space-y-0.5 text-[0.92em] leading-snug ${
                        light ? 'text-white/90' : 'text-slate-700'
                      }`}
                    >
                      {exp.bullets.filter(Boolean).map((b, i) => {
                        const bEd = editableProps(
                          onUpdateExperience
                            ? (v) => {
                                const nextBullets = [...exp.bullets];
                                nextBullets[i] = v;
                                onUpdateExperience(exp.id, 'bullets', nextBullets);
                              }
                            : null
                        );
                        return (
                          <li key={i} {...bEd} className={bEd.className || ''}>
                            {b}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'education') {
      if (!education.length) return null;
      return wrapInteractiveSection(
        <section
          key="education"
          className={isCards && !compact && !light ? 'bg-slate-50 p-3.5 rounded-lg border border-slate-200 mb-4' : 'mb-4'}
        >
          <SectionHeading title="Education" light={light} />
          <div className="space-y-2">
            {education.map((edu) => {
              const degEd = editableProps(onUpdateEducation ? (v) => onUpdateEducation(edu.id, 'degree', v) : null);
              const instEd = editableProps(
                onUpdateEducation ? (v) => onUpdateEducation(edu.id, 'institution', v) : null
              );
              const yrEd = editableProps(onUpdateEducation ? (v) => onUpdateEducation(edu.id, 'year', v) : null);
              const scEd = editableProps(onUpdateEducation ? (v) => onUpdateEducation(edu.id, 'score', v) : null);
              return (
                <div key={edu.id}>
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <h4
                      {...degEd}
                      className={`font-bold text-[0.95em] ${light ? 'text-white' : 'text-slate-900'} ${
                        degEd.className || ''
                      }`}
                    >
                      {edu.degree}
                    </h4>
                    <span
                      {...yrEd}
                      className={`text-[0.82em] font-semibold ${light ? 'text-white/80' : 'text-slate-600'} ${
                        yrEd.className || ''
                      }`}
                    >
                      {edu.year}
                    </span>
                  </div>
                  <div
                    className={`flex flex-wrap justify-between text-[0.88em] ${light ? 'text-white/85' : 'text-slate-600'}`}
                  >
                    <span {...instEd} className={instEd.className || ''}>
                      {edu.institution}
                    </span>
                    {edu.score && (
                      <span
                        {...scEd}
                        className={`font-semibold ${scEd.className || ''}`}
                        style={{ color: light ? '#fff' : accent }}
                      >
                        {edu.score}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'projects') {
      if (!projects.length) return null;
      return wrapInteractiveSection(
        <section
          key="projects"
          className={isCards && !light ? 'bg-slate-50 p-3.5 rounded-lg border border-slate-200 mb-4' : 'mb-4'}
        >
          <SectionHeading title="Key Projects" light={light} />
          <div className="space-y-2.5">
            {projects.map((proj) => {
              const nameEd = editableProps(onUpdateProject ? (v) => onUpdateProject(proj.id, 'name', v) : null);
              const descEd = editableProps(onUpdateProject ? (v) => onUpdateProject(proj.id, 'description', v) : null);
              return (
                <div key={proj.id}>
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <h4
                      {...nameEd}
                      style={{ fontSize: subSize }}
                      className={`font-bold ${light ? 'text-white' : 'text-slate-900'} ${nameEd.className || ''}`}
                    >
                      {proj.name}
                    </h4>
                    {proj.link && (
                      <span className="text-[0.8em] font-medium" style={{ color: light ? '#e2e8f0' : accent }}>
                        {proj.link}
                      </span>
                    )}
                  </div>
                  {proj.tech && (
                    <p className={`text-[0.84em] font-semibold mb-0.5 ${light ? 'text-white/80' : 'text-slate-500'}`}>
                      Tech Stack: {proj.tech}
                    </p>
                  )}
                  {proj.description && (
                    <p
                      {...descEd}
                      className={`text-[0.92em] leading-snug ${light ? 'text-white/90' : 'text-slate-700'} ${
                        descEd.className || ''
                      }`}
                    >
                      {proj.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'skills') {
      if (!skills.length) return null;
      return wrapInteractiveSection(
        <section key="skills" className="mb-4">
          <SectionHeading title="Core Skills" light={light} />
          {pill || template.category === 'Stylish' ? (
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded text-[0.84em] font-medium"
                  style={
                    light
                      ? { backgroundColor: 'rgba(255,255,255,0.18)', color: '#fff' }
                      : { backgroundColor: secondary, color: accent, border: `1px solid ${accent}35` }
                  }
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className={`text-[0.92em] leading-relaxed ${light ? 'text-white/90' : 'text-slate-700'}`}>
              {skills.join('  •  ')}
            </p>
          )}
        </section>
      );
    }

    if (key === 'certifications') {
      if (!certifications.length && !languages.length) return null;
      return wrapInteractiveSection(
        <div key="certifications">
          {certifications.length > 0 && (
            <section className="mb-4">
              <SectionHeading title="Certifications" light={light} />
              <ul
                className={`list-disc list-outside ml-4 space-y-1 text-[0.88em] ${
                  light ? 'text-white/90' : 'text-slate-700'
                }`}
              >
                {certifications.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </section>
          )}
          {languages.length > 0 && (
            <section className="mb-2">
              <SectionHeading title="Languages" light={light} />
              <p className={`text-[0.88em] ${light ? 'text-white/90' : 'text-slate-700'}`}>{languages.join(' • ')}</p>
            </section>
          )}
        </div>
      );
    }

    return null;
  };

  const nameEdProps = editableProps(onUpdatePersonal ? (v) => onUpdatePersonal('fullName', v) : null);
  const titleEdProps = editableProps(onUpdatePersonal ? (v) => onUpdatePersonal('jobTitle', v) : null);

  if (isSidebarLeft) {
    const sidebarKeys = ['skills', 'certifications'];
    const mainKeys = sectionOrder.filter((k) => !sidebarKeys.includes(k));
    const orderedSidebarKeys = sectionOrder.filter((k) => sidebarKeys.includes(k));

    return (
      <div
        style={{ fontSize: baseSize }}
        className={`${fontClass} w-full min-h-[1122px] bg-white text-slate-800 grid grid-cols-12 shadow-sm`}
      >
        <aside
          className="col-span-4 p-6 flex flex-col justify-between"
          style={{
            backgroundColor: isDarkSidebar ? accent : isTintedSidebar ? secondary : '#f8fafc',
            borderRight: !isDarkSidebar ? '1px solid #e2e8f0' : 'none'
          }}
        >
          <div>
            <div className="mb-5">
              <Avatar size="w-20 h-20 mb-3" borderLight={isDarkSidebar} />
              <h1
                {...nameEdProps}
                style={{ fontSize: `${17 * fontSizeScale}pt`, color: isDarkSidebar ? '#fff' : accent }}
                className={`font-extrabold leading-tight tracking-tight ${nameEdProps.className || ''}`}
              >
                {personal.fullName || 'Your Name'}
              </h1>
              <p
                {...titleEdProps}
                className={`font-semibold mt-1 text-[0.95em] ${
                  isDarkSidebar ? 'text-white/85' : 'text-slate-600'
                } ${titleEdProps.className || ''}`}
              >
                {personal.jobTitle || 'Target Role'}
              </p>
              <ContactItems light={isDarkSidebar} vertical />
            </div>

            {orderedSidebarKeys.map((k) => renderSectionByKey(k, { light: isDarkSidebar, pill: true }))}
          </div>
        </aside>

        <main className="col-span-8 p-7">{mainKeys.map((k) => renderSectionByKey(k))}</main>
      </div>
    );
  }

  if (isSidebarRight) {
    const rightKeys = ['education', 'skills', 'certifications'];
    const leftKeys = sectionOrder.filter((k) => !rightKeys.includes(k));
    const orderedRightKeys = sectionOrder.filter((k) => rightKeys.includes(k));

    return (
      <div style={{ fontSize: baseSize }} className={`${fontClass} w-full min-h-[1122px] bg-white text-slate-800 p-7`}>
        <header
          className="pb-4 mb-5 border-b-2 flex items-center justify-between gap-4"
          style={{ borderColor: accent }}
        >
          <div>
            <h1
              {...nameEdProps}
              style={{ fontSize: h1Size, color: accent }}
              className={`font-extrabold tracking-tight leading-tight ${nameEdProps.className || ''}`}
            >
              {personal.fullName || 'Your Name'}
            </h1>
            <p
              {...titleEdProps}
              className={`font-semibold text-slate-700 text-[1.05em] mt-0.5 ${titleEdProps.className || ''}`}
            >
              {personal.jobTitle || 'Target Role'}
            </p>
            <ContactItems />
          </div>
          <Avatar size="w-18 h-18" />
        </header>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8">{leftKeys.map((k) => renderSectionByKey(k))}</div>

          <aside
            className="col-span-4 p-4 rounded-lg"
            style={{ backgroundColor: isTintedSidebar ? secondary : '#f8fafc' }}
          >
            {orderedRightKeys.map((k) => renderSectionByKey(k, { compact: true, pill: true }))}
          </aside>
        </div>
      </div>
    );
  }

  const hasBanner =
    template.headerStyle === 'solid-banner' ||
    template.headerStyle === 'gradient-banner' ||
    template.headerStyle === 'dark-banner';

  const bannerStyle =
    template.headerStyle === 'dark-banner'
      ? { backgroundColor: '#0f172a', borderBottom: `4px solid ${accent}` }
      : template.headerStyle === 'gradient-banner'
      ? { background: `linear-gradient(135deg, ${accent} 0%, #0f172a 140%)` }
      : { backgroundColor: accent };

  return (
    <div style={{ fontSize: baseSize }} className={`${fontClass} w-full min-h-[1122px] bg-white text-slate-800`}>
      {hasBanner ? (
        <header style={bannerStyle} className="px-8 py-6 text-white flex items-center justify-between gap-5">
          <div className="flex-1">
            <h1
              {...nameEdProps}
              style={{ fontSize: h1Size }}
              className={`font-extrabold tracking-tight leading-tight ${nameEdProps.className || ''}`}
            >
              {personal.fullName || 'Your Name'}
            </h1>
            <p
              {...titleEdProps}
              className={`font-medium text-white/90 text-[1.08em] mt-0.5 ${titleEdProps.className || ''}`}
            >
              {personal.jobTitle || 'Target Role'}
            </p>
            <ContactItems light />
          </div>
          <Avatar size="w-20 h-20" borderLight />
        </header>
      ) : (
        <header
          className={`px-8 pt-7 pb-4 ${
            template.headerStyle === 'centered-line'
              ? 'text-center border-b-2'
              : template.headerStyle === 'left-bordered'
              ? 'border-l-4 ml-8 pl-4 mt-7 mb-2 pb-1'
              : 'border-b-2'
          }`}
          style={{ borderColor: accent }}
        >
          <div
            className={`flex items-center ${
              template.headerStyle === 'centered-line' ? 'justify-center' : 'justify-between'
            }`}
          >
            <div>
              <h1
                {...nameEdProps}
                style={{ fontSize: h1Size, color: accent }}
                className={`font-extrabold tracking-tight leading-tight ${nameEdProps.className || ''}`}
              >
                {personal.fullName || 'Your Name'}
              </h1>
              <p
                {...titleEdProps}
                className={`font-semibold text-slate-700 text-[1.05em] mt-0.5 ${titleEdProps.className || ''}`}
              >
                {personal.jobTitle || 'Target Role'}
              </p>
            </div>
            {template.headerStyle !== 'centered-line' && <Avatar size="w-16 h-16" />}
          </div>
          <div className={template.headerStyle === 'centered-line' ? 'flex justify-center' : ''}>
            <ContactItems />
          </div>
        </header>
      )}

      <div className="px-8 py-5">{sectionOrder.map((key) => renderSectionByKey(key))}</div>
    </div>
  );
};

// ============================================================================
// 4. FULL SCALED LIVE RESUME PREVIEW CARD (Shows Complete Sample Text Clearly)
// ============================================================================
const TemplateCard = ({ template, onSelect, isSelected, liveData }) => {
  const previewData = liveData || DEFAULT_RESUME_DATA;

  return (
    <div
      onClick={() => onSelect(template)}
      className={`group relative bg-white dark:bg-slate-900 rounded-3xl border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col hover:-translate-y-1.5 hover:shadow-2xl active:scale-[0.99] ${
        isSelected
          ? 'border-indigo-600 ring-2 ring-indigo-500/30 shadow-xl'
          : 'border-slate-200/90 dark:border-slate-800 shadow-sm'
      }`}
    >
      <div className="px-3.5 pt-3 pb-2 flex items-center justify-between gap-2 bg-slate-50/90 dark:bg-slate-800/70 border-b border-slate-100 dark:border-slate-800">
        <span
          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
            template.category === 'Professional'
              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800'
              : 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border border-purple-200/70 dark:border-purple-800'
          }`}
        >
          {template.category} #{template.number}
        </span>
        <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">{template.tag}</span>
      </div>

      <div className="p-3 bg-gradient-to-b from-slate-100 to-slate-200/70 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center relative">
        <div className="w-[214px] h-[296px] bg-white rounded-xl shadow-md border border-slate-300/90 overflow-hidden relative select-none">
          <div
            style={{
              width: '794px',
              minHeight: '1123px',
              transform: 'scale(0.2695)',
              transformOrigin: 'top left',
              pointerEvents: 'none'
            }}
          >
            <ResumeDocument
              data={previewData}
              template={template}
              fontSizeScale={1}
              showPhotoEnabled={template.showPhoto}
            />
          </div>

          <div className="absolute inset-x-2.5 bottom-2.5 bg-slate-900/95 backdrop-blur-md text-white py-2 px-3 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Customize Template</span>
          </div>
        </div>
      </div>

      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 transition-colors truncate">
              {template.name}
            </h3>
            <span
              className="w-3.5 h-3.5 rounded-full shrink-0 border border-slate-200 shadow-sm"
              style={{ backgroundColor: template.accent }}
              title="Accent Color"
            />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{template.description}</p>
        </div>

        <button
          type="button"
          className="mt-3 w-full py-2.5 px-3 rounded-2xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white transition-all flex items-center justify-center gap-1.5 shadow-xs"
        >
          <span>Use This Format</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 5. MAIN APPLICATION: PATIL_AK RESUME CREATOR (Mobile-App Interactive UI)
// ============================================================================
export default function App() {
  useEffect(() => {
    document.title = 'Patil_Ak resume creator';
  }, []);

  const [view, setView] = useState('gallery'); // 'gallery' | 'editor'
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [activeCategoryTab, setActiveCategoryTab] = useState('All'); // 'All' | 'Professional' | 'Stylish'
  const [searchQuery, setSearchQuery] = useState('');

  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem('patil_ak_resume_creator_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_RESUME_DATA,
          ...parsed,
          personal: { ...DEFAULT_RESUME_DATA.personal, ...(parsed.personal || {}) },
          sectionOrder:
            Array.isArray(parsed.sectionOrder) && parsed.sectionOrder.length > 0
              ? parsed.sectionOrder
              : DEFAULT_RESUME_DATA.sectionOrder,
          sectionVisibility: {
            ...DEFAULT_RESUME_DATA.sectionVisibility,
            ...(parsed.sectionVisibility || {})
          }
        };
      }
      return DEFAULT_RESUME_DATA;
    } catch {
      return DEFAULT_RESUME_DATA;
    }
  });

  const [activeFormTab, setActiveFormTab] = useState('personal');
  const [customColor, setCustomColor] = useState('');
  const [customFont, setCustomFont] = useState('');
  const [fontSizeScale, setFontSizeScale] = useState(1);
  const [showPhotoEnabled, setShowPhotoEnabled] = useState(true);
  const [previewZoom, setPreviewZoom] = useState(0.76);
  const [newSkill, setNewSkill] = useState('');
  const [newCert, setNewCert] = useState('');
  const [newLang, setNewLang] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [mobilePane, setMobilePane] = useState('form'); // 'form' | 'preview'
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const dragFromRef = useRef(null);
  const dragToRef = useRef(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Undo / Redo History & 1-Page A4 Guide State
  const [historyPast, setHistoryPast] = useState([]);
  const [historyFuture, setHistoryFuture] = useState([]);
  const [showPageGuide, setShowPageGuide] = useState(true);
  const jsonImportRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3400);
  };

  const commitResumeChange = (updater) => {
    setResumeData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (next !== prev) {
        setHistoryPast((h) => [...h.slice(-29), prev]);
        setHistoryFuture([]);
      }
      return next;
    });
  };

  const handleUndo = () => {
    if (historyPast.length === 0) return;
    const previous = historyPast[historyPast.length - 1];
    setHistoryPast((h) => h.slice(0, -1));
    setHistoryFuture((f) => [resumeData, ...f]);
    setResumeData(previous);
    showToast('Undid last change');
  };

  const handleRedo = () => {
    if (historyFuture.length === 0) return;
    const next = historyFuture[0];
    setHistoryFuture((f) => f.slice(1));
    setHistoryPast((h) => [...h, resumeData]);
    setResumeData(next);
    showToast('Redid change');
  };

  const applyRolePreset = (presetKey) => {
    const presets = {
      sde: {
        jobTitle: 'Full Stack Software Engineer',
        summary:
          'Software engineer experienced in building scalable web applications, REST/GraphQL APIs, and responsive interfaces with React, Node.js, and cloud deployment.',
        skills: ['JavaScript', 'TypeScript', 'React.js', 'Node.js', 'REST APIs', 'SQL', 'Git', 'Docker']
      },
      data: {
        jobTitle: 'Data Analyst & ML Engineer',
        summary:
          'Analytical engineer skilled in SQL, Python, data visualization, and predictive modeling to turn raw operational datasets into clear business decisions.',
        skills: ['Python', 'SQL', 'Pandas', 'Power BI', 'Machine Learning', 'Statistics', 'ETL', 'Git']
      },
      product: {
        jobTitle: 'Product & Operations Specialist',
        summary:
          'Detail-oriented specialist experienced in cross-functional execution, workflow automation, stakeholder alignment, and metric-driven product improvements.',
        skills: ['Product Strategy', 'SQL Basics', 'Agile / Scrum', 'Analytics', 'Stakeholder Mgmt', 'Documentation']
      },
      fresher: {
        jobTitle: 'Graduate Software Trainee',
        summary:
          'Motivated computer science graduate with hands-on project experience in full-stack development, problem solving, and collaborative software engineering.',
        skills: ['Data Structures', 'Java / JS', 'HTML & CSS', 'React', 'SQL', 'Git & GitHub', 'Problem Solving']
      }
    };
    const chosen = presets[presetKey];
    if (!chosen) return;
    commitResumeChange((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        jobTitle: chosen.jobTitle,
        summary: chosen.summary
      },
      skills: chosen.skills
    }));
    showToast(`Applied ${chosen.jobTitle} preset!`);
  };

  const enhanceExperienceBullets = (expId) => {
    const actionVerbs = ['Engineered', 'Architected', 'Streamlined', 'Delivered', 'Automated'];
    commitResumeChange((prev) => ({
      ...prev,
      experience: prev.experience.map((exp, idx) => {
        if (exp.id !== expId) return exp;
        const upgraded = (exp.bullets || []).filter(Boolean).map((line, bIdx) => {
          const cleaned = line.replace(/^(developed|built|worked on|helped with|responsible for)\s+/i, '').trim();
          const verb = actionVerbs[(idx + bIdx) % actionVerbs.length];
          const hasMetric = /\d+%|\bx\b|\bms\b|\bseconds\b|\busers\b|\bteam\b/i.test(cleaned);
          const suffix = hasMetric ? '' : ', improving delivery speed and reliability across teams';
          return `${verb} ${
            cleaned ? cleaned.charAt(0).toLowerCase() + cleaned.slice(1) : 'core product workflows'
          }${suffix}.`;
        });
        return { ...exp, bullets: upgraded };
      })
    }));
    showToast('Polished experience bullet points!');
  };

  const handleExportJsonBackup = () => {
    const blob = new Blob([JSON.stringify({ templateId: selectedTemplate.id, resumeData }, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (resumeData.personal.fullName || 'Resume').trim().replace(/\s+/g, '_');
    link.download = `${safeName}_Patil_Ak_Backup.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('JSON backup saved!');
  };

  const handleImportJsonBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = parsed.resumeData || parsed;
        if (incoming && typeof incoming === 'object') {
          commitResumeChange((prev) => ({
            ...prev,
            ...incoming,
            personal: { ...prev.personal, ...(incoming.personal || {}) }
          }));
          showToast('JSON backup restored!');
        }
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Instagram Follow-Gate Restriction State
  const [hasFollowedInsta, setHasFollowedInsta] = useState(() => {
    try {
      return localStorage.getItem('patil_ak_insta_followed') === 'true';
    } catch {
      return false;
    }
  });
  const [showFollowModal, setShowFollowModal] = useState(false);
  const [pendingDownloadType, setPendingDownloadType] = useState(null);
  const [instaClicked, setInstaClicked] = useState(false);
  const [instaUsernameInput, setInstaUsernameInput] = useState('');

  const resumePrintRef = useRef(null);
  const sectionListRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('patil_ak_resume_creator_v2', JSON.stringify(resumeData));
    } catch (e) {
      console.warn('Storage save skipped:', e);
    }
  }, [resumeData]);

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl);
    setCustomColor('');
    setCustomFont('');
    setShowPhotoEnabled(tpl.showPhoto);
    setView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const professionalTemplates = useMemo(
    () =>
      TEMPLATES.filter(
        (t) =>
          t.category === 'Professional' &&
          (t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            `#${t.number}`.includes(searchQuery.toLowerCase()))
      ),
    [searchQuery]
  );

  const stylishTemplates = useMemo(
    () =>
      TEMPLATES.filter(
        (t) =>
          t.category === 'Stylish' &&
          (t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            `#${t.number}`.includes(searchQuery.toLowerCase()))
      ),
    [searchQuery]
  );

  const atsScore = useMemo(() => {
    let score = 35;
    if (resumeData.personal.fullName) score += 8;
    if (resumeData.personal.email && resumeData.personal.phone) score += 10;
    if (resumeData.personal.summary && resumeData.personal.summary.length > 50) score += 12;
    if (resumeData.experience.length >= 1) score += 12;
    if (resumeData.experience.some((e) => e.bullets && e.bullets.length >= 2)) score += 6;
    if (resumeData.education.length >= 1) score += 7;
    if (resumeData.skills.length >= 5) score += 6;
    if (resumeData.projects.length >= 1) score += 4;
    return Math.min(100, score);
  }, [resumeData]);

  const atsSuggestions = useMemo(() => {
    const tips = [];
    if (!resumeData.personal.summary || resumeData.personal.summary.length < 50) {
      tips.push('Expand summary to 50+ characters with your core domain');
    }
    if (!resumeData.experience.some((e) => (e.bullets || []).some((b) => /\d+%|\b\d+\b/.test(b)))) {
      tips.push('Add measurable numbers/metrics (%, speed, scale) to experience bullets');
    }
    if (resumeData.skills.length < 6) {
      tips.push('Add at least 6 relevant technical or role keywords in Skills');
    }
    if (resumeData.projects.length === 0) {
      tips.push('Include at least 1 project to boost practical proof');
    }
    return tips.slice(0, 3);
  }, [resumeData]);

  // Smooth Pointer / Mouse / Touch Drag-and-Drop + Up/Down Section Reordering
  const moveSection = (index, direction) => {
    commitResumeChange((prev) => {
      const order = [...prev.sectionOrder];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= order.length) return prev;
      const [moved] = order.splice(index, 1);
      order.splice(targetIndex, 0, moved);
      return { ...prev, sectionOrder: order };
    });
  };

  const reorderSections = (fromIdx, toIdx) => {
    if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
    commitResumeChange((prev) => {
      const order = [...prev.sectionOrder];
      const [moved] = order.splice(fromIdx, 1);
      order.splice(toIdx, 0, moved);
      return { ...prev, sectionOrder: order };
    });
  };

  const handlePointerDragStart = (e, idx) => {
    e.preventDefault();
    dragFromRef.current = idx;
    dragToRef.current = idx;
    setDraggedIndex(idx);
    setDragOverIndex(idx);

    const handlePointerMove = (moveEvent) => {
      const clientY = moveEvent.touches ? moveEvent.touches[0].clientY : moveEvent.clientY;
      if (!sectionListRef.current) return;
      const items = Array.from(sectionListRef.current.querySelectorAll('[data-section-item]'));
      for (let i = 0; i < items.length; i++) {
        const rect = items[i].getBoundingClientRect();
        if (clientY >= rect.top && clientY <= rect.bottom) {
          dragToRef.current = i;
          setDragOverIndex(i);
          break;
        }
      }
    };

    const handlePointerUp = () => {
      const from = dragFromRef.current;
      const to = dragToRef.current;
      if (from !== null && to !== null && from !== to) {
        reorderSections(from, to);
        showToast('Section order updated!');
      }
      dragFromRef.current = null;
      dragToRef.current = null;
      setDraggedIndex(null);
      setDragOverIndex(null);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerUp);
  };

  const toggleSectionVisibility = (key) => {
    commitResumeChange((prev) => ({
      ...prev,
      sectionVisibility: {
        ...prev.sectionVisibility,
        [key]: prev.sectionVisibility[key] === false ? true : false
      }
    }));
  };

  const sectionLabels = {
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    projects: 'Key Projects',
    skills: 'Core Skills',
    certifications: 'Certifications & Languages'
  };

  // Personal & Photo Handlers
  const updatePersonal = (field, value) => {
    commitResumeChange((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updatePersonal('photo', reader.result);
      setShowPhotoEnabled(true);
      showToast('Profile photo added.');
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    updatePersonal('photo', '');
    setShowPhotoEnabled(false);
    showToast('Profile photo removed.');
  };

  // Experience CRUD
  const addExperience = () => {
    commitResumeChange((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: `exp-${Date.now()}`,
          role: 'Software Engineer',
          company: 'Sample Tech Company',
          location: 'Bengaluru, Karnataka',
          startDate: 'Jan 2024',
          endDate: 'Present',
          bullets: ['Built responsive features and improved performance.']
        }
      ]
    }));
  };

  const updateExperience = (id, field, value) => {
    commitResumeChange((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    }));
  };

  const removeExperience = (id) => {
    commitResumeChange((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id)
    }));
  };

  // Education CRUD
  const addEducation = () => {
    commitResumeChange((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          degree: 'B.Tech / B.Sc / MCA',
          institution: 'Sample Institute of Technology',
          year: '2018 - 2022',
          score: '8.5 CGPA'
        }
      ]
    }));
  };

  const updateEducation = (id, field, value) => {
    commitResumeChange((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    }));
  };

  const removeEducation = (id) => {
    commitResumeChange((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id)
    }));
  };

  // Projects CRUD
  const addProject = () => {
    commitResumeChange((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          name: 'Sample Web Application',
          tech: 'React, Node.js, Tailwind CSS',
          link: 'github.com/akashpatil-sample/project',
          description: 'Designed and implemented core modules with clean UI and API integration.'
        }
      ]
    }));
  };

  const updateProject = (id, field, value) => {
    commitResumeChange((prev) => ({
      ...prev,
      projects: prev.projects.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    }));
  };

  const removeProject = (id) => {
    commitResumeChange((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id)
    }));
  };

  const addSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    commitResumeChange((prev) => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
    setNewSkill('');
  };

  const removeSkill = (idx) => {
    commitResumeChange((prev) => ({ ...prev, skills: prev.skills.filter((_, i) => i !== idx) }));
  };

  const addCert = (e) => {
    e.preventDefault();
    if (!newCert.trim()) return;
    commitResumeChange((prev) => ({ ...prev, certifications: [...prev.certifications, newCert.trim()] }));
    setNewCert('');
  };

  const addLang = (e) => {
    e.preventDefault();
    if (!newLang.trim()) return;
    commitResumeChange((prev) => ({ ...prev, languages: [...prev.languages, newLang.trim()] }));
    setNewLang('');
  };

  // ==========================================================================
  // RELIABLE PDF DOWNLOAD (Direct jsPDF/html2canvas if available + A4 Print)
  // ==========================================================================
  const loadScript = (src) =>
    new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(script);
    });

  const handleDirectPDFDownload = async () => {
    if (!resumePrintRef.current) return;
    setIsExportingPdf(true);
    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');

      const html2canvasFn = window.html2canvas;
      const jsPdfConstructor = window.jspdf?.jsPDF;

      if (html2canvasFn && jsPdfConstructor) {
        const element = resumePrintRef.current;
        const prevTransform = element.style.transform;
        element.style.transform = 'scale(1)';

        const canvas = await html2canvasFn(element, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff'
        });

        element.style.transform = prevTransform;

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPdfConstructor('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        let heightLeft = pdfHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();

        while (heightLeft > 0) {
          position = heightLeft - pdfHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
          heightLeft -= pdf.internal.pageSize.getHeight();
        }

        const safeName = (resumeData.personal.fullName || 'Resume').trim().replace(/\s+/g, '_');
        pdf.save(`${safeName}_Patil_Ak_Resume.pdf`);
        showToast('PDF downloaded successfully!');
      } else {
        window.print();
      }
    } catch (err) {
      console.warn('Direct PDF fallback to print view:', err);
      showToast('Opening A4 print view — choose "Save as PDF".');
      window.print();
    } finally {
      setIsExportingPdf(false);
    }
  };

  // ==========================================================================
  // FORMAT-PRESERVING EDITABLE EXPORTS (.DOC, .RTF, .HTML)
  // ==========================================================================
  const buildStyledDocumentHtml = () => {
    const accent = customColor || selectedTemplate.accent;
    const secondary = selectedTemplate.secondary || '#f8fafc';
    const {
      personal,
      experience,
      education,
      projects,
      skills,
      certifications,
      languages,
      sectionOrder,
      sectionVisibility
    } = resumeData;

    const vis = (k) => sectionVisibility?.[k] !== false;

    const sectionBlockHtml = (key) => {
      if (!vis(key)) return '';
      if (key === 'summary' && personal.summary) {
        return `
          <div style="margin-bottom:14px;">
            <div style="font-size:12pt;font-weight:bold;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:3px;margin-bottom:6px;">Professional Summary</div>
            <p style="margin:0;font-size:10.5pt;color:#334155;">${personal.summary}</p>
          </div>`;
      }
      if (key === 'experience' && experience.length) {
        return `
          <div style="margin-bottom:14px;">
            <div style="font-size:12pt;font-weight:bold;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:3px;margin-bottom:8px;">Work Experience</div>
            ${experience
              .map(
                (exp) => `
              <div style="margin-bottom:10px;">
                <table style="width:100%;border-collapse:collapse;">
                  <tr>
                    <td style="font-weight:bold;font-size:10.5pt;color:#0f172a;">${exp.role}</td>
                    <td style="text-align:right;font-weight:bold;font-size:9.5pt;color:${accent};">${exp.startDate} – ${exp.endDate}</td>
                  </tr>
                  <tr>
                    <td style="font-size:9.5pt;color:#475569;">${exp.company}</td>
                    <td style="text-align:right;font-size:9pt;color:#64748b;">${exp.location || ''}</td>
                  </tr>
                </table>
                <ul style="margin:4px 0 0 18px;padding:0;color:#334155;font-size:10pt;">
                  ${(exp.bullets || []).filter(Boolean).map((b) => `<li style="margin-bottom:2px;">${b}</li>`).join('')}
                </ul>
              </div>`
              )
              .join('')}
          </div>`;
      }
      if (key === 'education' && education.length) {
        return `
          <div style="margin-bottom:14px;">
            <div style="font-size:12pt;font-weight:bold;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:3px;margin-bottom:8px;">Education</div>
            ${education
              .map(
                (edu) => `
              <div style="margin-bottom:8px;">
                <table style="width:100%;border-collapse:collapse;">
                  <tr>
                    <td style="font-weight:bold;font-size:10.5pt;color:#0f172a;">${edu.degree}</td>
                    <td style="text-align:right;font-weight:bold;font-size:9.5pt;color:#475569;">${edu.year}</td>
                  </tr>
                  <tr>
                    <td style="font-size:9.5pt;color:#475569;">${edu.institution}</td>
                    <td style="text-align:right;font-weight:bold;font-size:9.5pt;color:${accent};">${edu.score || ''}</td>
                  </tr>
                </table>
              </div>`
              )
              .join('')}
          </div>`;
      }
      if (key === 'projects' && projects.length) {
        return `
          <div style="margin-bottom:14px;">
            <div style="font-size:12pt;font-weight:bold;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:3px;margin-bottom:8px;">Key Projects</div>
            ${projects
              .map(
                (p) => `
              <div style="margin-bottom:8px;">
                <div style="font-weight:bold;font-size:10.5pt;color:#0f172a;">${p.name} ${
                  p.link ? `<span style="font-weight:normal;font-size:9pt;color:${accent};">(${p.link})</span>` : ''
                }</div>
                ${p.tech ? `<div style="font-size:9pt;font-weight:bold;color:#64748b;">Tech: ${p.tech}</div>` : ''}
                <p style="margin:2px 0 0 0;font-size:10pt;color:#334155;">${p.description || ''}</p>
              </div>`
              )
              .join('')}
          </div>`;
      }
      if (key === 'skills' && skills.length) {
        return `
          <div style="margin-bottom:14px;">
            <div style="font-size:12pt;font-weight:bold;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:3px;margin-bottom:8px;">Core Skills</div>
            <p style="margin:0;font-size:10pt;color:#1e293b;background:${secondary};padding:8px 10px;border-left:3px solid ${accent};">${skills.join('  •  ')}</p>
          </div>`;
      }
      if (key === 'certifications' && (certifications.length || languages.length)) {
        return `
          <div style="margin-bottom:10px;">
            <div style="font-size:12pt;font-weight:bold;text-transform:uppercase;color:${accent};border-bottom:2px solid ${accent};padding-bottom:3px;margin-bottom:6px;">Certifications & Languages</div>
            ${
              certifications.length
                ? `<ul style="margin:0 0 6px 18px;padding:0;font-size:10pt;color:#334155;">${certifications
                    .map((c) => `<li>${c}</li>`)
                    .join('')}</ul>`
                : ''
            }
            ${
              languages.length
                ? `<p style="margin:0;font-size:9.5pt;color:#475569;"><strong>Languages:</strong> ${languages.join(' • ')}</p>`
                : ''
            }
          </div>`;
      }
      return '';
    };

    const orderedBody = (sectionOrder || []).map(sectionBlockHtml).join('');

    return `
      <div style="font-family:Calibri,Arial,sans-serif;color:#1e293b;line-height:1.45;max-width:794px;margin:0 auto;background:#ffffff;">
        <div style="background:${accent};color:#ffffff;padding:22px 28px;margin-bottom:18px;">
          <div style="font-size:22pt;font-weight:bold;letter-spacing:0.3px;">${personal.fullName || 'Your Name'}</div>
          <div style="font-size:11.5pt;margin-top:3px;opacity:0.95;">${personal.jobTitle || ''}</div>
          <div style="font-size:9pt;margin-top:8px;opacity:0.9;">
            ${[personal.email, personal.phone, personal.location, personal.linkedin, personal.github, personal.website]
              .filter(Boolean)
              .join('  |  ')}
          </div>
        </div>
        <div style="padding:0 28px 24px 28px;">
          ${orderedBody}
        </div>
      </div>
    `;
  };

  const handleDownloadEditableDoc = () => {
    const bodyContent = buildStyledDocumentHtml();
    const docWrapper = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office'
            xmlns:w='urn:schemas-microsoft-com:office:word'
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset="utf-8"><title>${resumeData.personal.fullName || 'Resume'}</title></head>
      <body contenteditable="true">${bodyContent}</body>
      </html>
    `;
    const blob = new Blob(['\ufeff', docWrapper], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (resumeData.personal.fullName || 'Resume').trim().replace(/\s+/g, '_');
    link.download = `${safeName}_Editable.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Editable Word (.doc) downloaded with formatting preserved!');
  };

  const handleDownloadEditableRtf = () => {
    const { personal, experience, education, projects, skills, certifications, languages } = resumeData;
    const escapeRtf = (str = '') =>
      String(str)
        .replace(/\\/g, '\\\\')
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}');

    let rtf = '{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Calibri;}}\n';
    rtf += `\\f0\\fs36\\b ${escapeRtf(personal.fullName || 'Resume')}\\b0\\fs22\\par\n`;
    rtf += `${escapeRtf(personal.jobTitle || '')}\\par\n`;
    rtf += `\\fs18 ${escapeRtf(
      [personal.email, personal.phone, personal.location, personal.linkedin, personal.github].filter(Boolean).join(' | ')
    )}\\par\\par\n`;

    if (personal.summary) {
      rtf += `\\fs24\\b PROFESSIONAL SUMMARY\\b0\\fs20\\par ${escapeRtf(personal.summary)}\\par\\par\n`;
    }
    if (experience.length) {
      rtf += `\\fs24\\b WORK EXPERIENCE\\b0\\fs20\\par\n`;
      experience.forEach((exp) => {
        rtf += `\\b ${escapeRtf(exp.role)} - ${escapeRtf(exp.company)}\\b0 (${escapeRtf(exp.startDate)} - ${escapeRtf(
          exp.endDate
        )})\\par\n`;
        (exp.bullets || []).filter(Boolean).forEach((b) => {
          rtf += `\\bullet  ${escapeRtf(b)}\\par\n`;
        });
        rtf += `\\par\n`;
      });
    }
    if (education.length) {
      rtf += `\\fs24\\b EDUCATION\\b0\\fs20\\par\n`;
      education.forEach((edu) => {
        rtf += `\\b ${escapeRtf(edu.degree)}\\b0 - ${escapeRtf(edu.institution)} (${escapeRtf(edu.year)}) ${
          edu.score ? `| ${escapeRtf(edu.score)}` : ''
        }\\par\n`;
      });
      rtf += `\\par\n`;
    }
    if (projects.length) {
      rtf += `\\fs24\\b PROJECTS\\b0\\fs20\\par\n`;
      projects.forEach((p) => {
        rtf += `\\b ${escapeRtf(p.name)}\\b0 ${p.tech ? `[${escapeRtf(p.tech)}]` : ''}\\par ${escapeRtf(
          p.description || ''
        )}\\par\\par\n`;
      });
    }
    if (skills.length) {
      rtf += `\\fs24\\b SKILLS\\b0\\fs20\\par ${escapeRtf(skills.join(' • '))}\\par\\par\n`;
    }
    if (certifications.length) {
      rtf += `\\fs24\\b CERTIFICATIONS\\b0\\fs20\\par ${escapeRtf(certifications.join(' • '))}\\par\n`;
    }
    if (languages.length) {
      rtf += `\\fs20\\b LANGUAGES:\\b0 ${escapeRtf(languages.join(' • '))}\\par\n`;
    }
    rtf += '}';

    const blob = new Blob([rtf], { type: 'application/rtf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (personal.fullName || 'Resume').trim().replace(/\s+/g, '_');
    link.download = `${safeName}_Editable.rtf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Editable Rich Text (.rtf) downloaded — opens cleanly in Word & Docs!');
  };

  const handleDownloadEditableHtml = () => {
    const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${resumeData.personal.fullName || 'Resume'} - Patil_Ak resume creator</title>
</head>
<body contenteditable="true" style="margin:24px;background:#f1f5f9;">
  ${buildStyledDocumentHtml()}
</body>
</html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (resumeData.personal.fullName || 'Resume').trim().replace(/\s+/g, '_');
    link.download = `${safeName}_Editable.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Editable formatted HTML document downloaded!');
  };

  // ==========================================================================
  // INSTAGRAM FOLLOW RESTRICTION GATE FOR ALL DOWNLOADS
  // ==========================================================================
  const executeDownloadByType = (type) => {
    if (type === 'pdf') handleDirectPDFDownload();
    else if (type === 'doc') handleDownloadEditableDoc();
    else if (type === 'rtf') handleDownloadEditableRtf();
    else if (type === 'html') handleDownloadEditableHtml();
  };

  const requestDownloadWithFollowGate = (type) => {
    if (hasFollowedInsta) {
      executeDownloadByType(type);
      return;
    }
    setPendingDownloadType(type);
    setShowFollowModal(true);
  };

  const handleOpenInstagramProfile = () => {
    window.open(FOUNDER_INFO.instagram, '_blank', 'noopener,noreferrer');
    setInstaClicked(true);
  };

  const handleConfirmFollowedAndDownload = (e) => {
    e.preventDefault();
    if (!instaClicked) {
      showToast('Pehle "Follow on Instagram" button par click karke follow karein.');
      return;
    }
    setHasFollowedInsta(true);
    try {
      localStorage.setItem('patil_ak_insta_followed', 'true');
    } catch {
      // ignore storage errors
    }
    setShowFollowModal(false);
    showToast('Thank you for following @patil_akash__96k! Download unlocked.');
    if (pendingDownloadType) {
      const typeToRun = pendingDownloadType;
      setPendingDownloadType(null);
      setTimeout(() => executeDownloadByType(typeToRun), 250);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-600 selection:text-white pb-16 sm:pb-0">
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #ak-a4-print-area, #ak-a4-print-area * {
            visibility: visible !important;
          }
          #ak-a4-print-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 210mm !important;
            min-height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            transform: none !important;
            box-shadow: none !important;
            z-index: 99999 !important;
          }
          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* INSTAGRAM FOLLOW RESTRICTION MODAL */}
      {showFollowModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowFollowModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 p-0.5 shadow-lg mb-4">
                <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-pink-600" />
                </div>
              </div>

              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-800 mb-2">
                Download Locked • Follow Required
              </span>

              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Follow on Instagram to Download
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Apna resume ({pendingDownloadType?.toUpperCase() || 'FILE'}) free me download karne ke liye pehle
                founder <strong className="text-slate-900 dark:text-white">{FOUNDER_INFO.name}</strong> ki Instagram ID{' '}
                <strong className="text-pink-600">{FOUNDER_INFO.instagramHandle}</strong> ko follow karein.
              </p>

              <button
                type="button"
                onClick={handleOpenInstagramProfile}
                className="mt-5 w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-pink-600 to-purple-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-pink-500/25 flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <Instagram className="w-4 h-4" />
                <span>1. Follow {FOUNDER_INFO.instagramHandle}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <form onSubmit={handleConfirmFollowedAndDownload} className="w-full mt-4 space-y-3 text-left">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Your Instagram Username (Optional)
                  </label>
                  <input
                    type="text"
                    value={instaUsernameInput}
                    onChange={(e) => setInstaUsernameInput(e.target.value)}
                    placeholder="@your_insta_id"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:ring-2 focus:ring-pink-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                    instaClicked
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/25'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>2. I Followed — Unlock & Download Now</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TOP APP HEADER BAR */}
      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-white/85 dark:bg-slate-900/85 border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div onClick={() => setView('gallery')} className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-xl tracking-tight bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                  Patil_Ak resume creator
                </span>
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  100 TEMPLATES
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                50 Professional + 50 Stylish Formats • Interactive Resume Studio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap justify-end">
            {view === 'editor' ? (
              <>
                <button
                  type="button"
                  onClick={() => setView('gallery')}
                  className="px-3 py-2 rounded-2xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 active:scale-95 transition-all"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-indigo-600" />
                  <span>100 Templates</span>
                </button>

                <button
                  type="button"
                  onClick={() => requestDownloadWithFollowGate('doc')}
                  className="px-3 py-2 rounded-2xl text-xs font-semibold bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 flex items-center gap-1 active:scale-95 transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>.DOC</span>
                </button>

                <button
                  type="button"
                  onClick={() => requestDownloadWithFollowGate('rtf')}
                  className="px-3 py-2 rounded-2xl text-xs font-semibold bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 flex items-center gap-1 active:scale-95 transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>.RTF</span>
                </button>

                <button
                  type="button"
                  onClick={() => requestDownloadWithFollowGate('html')}
                  className="hidden sm:flex px-3 py-2 rounded-2xl text-xs font-semibold bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 items-center gap-1 active:scale-95 transition-all"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>.HTML</span>
                </button>

                <button
                  type="button"
                  onClick={() => requestDownloadWithFollowGate('pdf')}
                  disabled={isExportingPdf}
                  className="px-4 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/25 flex items-center gap-1.5 disabled:opacity-60 active:scale-95 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isExportingPdf ? 'Generating PDF...' : 'Download PDF'}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleSelectTemplate(selectedTemplate)}
                className="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 flex items-center gap-2 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open Split Editor</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* VIEW 1: 100 TEMPLATES GALLERY */}
      {view === 'gallery' && (
        <main className="flex-1">
          <section className="bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800 py-10 px-4">
            <div className="max-w-5xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 shadow-sm text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>100 Clear Resume Formats • 50 Professional & 50 Stylish</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Patil_Ak resume creator
              </h1>

              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Pick from <strong>50 Professional</strong> and <strong>50 Stylish</strong> templates. Edit your details on
                the left, reorder sections via drag-and-drop or up/down buttons, preview live on the right, and download
                as <strong>PDF</strong> or editable <strong>.DOC / .RTF / .HTML</strong>.
              </p>

              <div className="mt-7 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search 100 templates by name, number (#1-#50), or style..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
                  />
                </div>

                <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl w-full sm:w-auto justify-center">
                  {['All', 'Professional', 'Stylish'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveCategoryTab(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        activeCategoryTab === tab
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                    >
                      {tab === 'All'
                        ? 'All (100)'
                        : tab === 'Professional'
                        ? 'Professional (50)'
                        : 'Stylish (50)'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">
            {(activeCategoryTab === 'All' || activeCategoryTab === 'Professional') && (
              <section id="professional-section">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                        1
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        Professional Resume
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {professionalTemplates.length} of 50 Templates
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Clean, structured, recruiter-friendly formats for corporate, engineering, finance, and academic applications.
                    </p>
                  </div>
                </div>

                {professionalTemplates.length === 0 ? (
                  <p className="text-center py-8 text-slate-500">No professional templates match "{searchQuery}".</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                    {professionalTemplates.map((tpl) => (
                      <TemplateCard
                        key={tpl.id}
                        template={tpl}
                        liveData={resumeData}
                        isSelected={selectedTemplate.id === tpl.id}
                        onSelect={handleSelectTemplate}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {(activeCategoryTab === 'All' || activeCategoryTab === 'Stylish') && (
              <section id="stylish-section">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center font-bold text-sm">
                        2
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        Stylish Resume
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                        {stylishTemplates.length} of 50 Templates
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Distinctive modern layouts with banners, sidebars, timelines, accent cards, and profile photo support.
                    </p>
                  </div>
                </div>

                {stylishTemplates.length === 0 ? (
                  <p className="text-center py-8 text-slate-500">No stylish templates match "{searchQuery}".</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                    {stylishTemplates.map((tpl) => (
                      <TemplateCard
                        key={tpl.id}
                        template={tpl}
                        liveData={resumeData}
                        isSelected={selectedTemplate.id === tpl.id}
                        onSelect={handleSelectTemplate}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        </main>
      )}

      {/* VIEW 2: 2-SECTION SPLIT WORKSPACE */}
      {view === 'editor' && (
        <main className="flex-1 flex flex-col">
          <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5">
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {selectedTemplate.category} #{selectedTemplate.number} • {selectedTemplate.name}
                </span>

                <div
                  className="hidden sm:flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg"
                  title={atsSuggestions.join(' • ') || 'Strong ATS resume!'}
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">ATS Score:</span>
                  <span className="text-xs font-extrabold text-emerald-600">{atsScore}%</span>
                </div>

                <div className="hidden md:flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={historyPast.length === 0}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 disabled:opacity-35"
                    title="Undo"
                  >
                    ↶ Undo
                  </button>
                  <button
                    type="button"
                    onClick={handleRedo}
                    disabled={historyFuture.length === 0}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 disabled:opacity-35"
                    title="Redo"
                  >
                    ↷ Redo
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setResumeData(DEFAULT_RESUME_DATA);
                    setShowPhotoEnabled(selectedTemplate.showPhoto);
                    showToast('Loaded sample data for Akash Patil.');
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Reset Sample</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setResumeData(EMPTY_RESUME_DATA);
                    showToast('Cleared resume fields.');
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>

                <div className="flex lg:hidden bg-slate-200 dark:bg-slate-800 p-0.5 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMobilePane('form')}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      mobilePane === 'form' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : ''
                    }`}
                  >
                    Form
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobilePane('preview')}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      mobilePane === 'preview' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : ''
                    }`}
                  >
                    Preview
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT SECTION: FORM FILLING, SECTION ORDER & DESIGN */}
            <div
              className={`lg:col-span-5 xl:col-span-5 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col ${
                mobilePane === 'preview' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div className="flex overflow-x-auto border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-2 pt-2 gap-1">
                {[
                  { id: 'personal', label: 'Personal', icon: User },
                  { id: 'experience', label: 'Experience', icon: Briefcase },
                  { id: 'education', label: 'Education', icon: GraduationCap },
                  { id: 'projects', label: 'Projects', icon: Code },
                  { id: 'skills', label: 'Skills & More', icon: Award },
                  { id: 'layout', label: 'Order & Style', icon: Sliders }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeFormTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFormTab(tab.id)}
                      className={`px-3 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 border-b-2 transition-all ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 border-indigo-600 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 space-y-5 overflow-y-auto max-h-[calc(100vh-145px)]">
                {activeFormTab === 'personal' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base">Personal Details</h3>
                      <span className="text-xs text-slate-400">Live sync enabled</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {resumeData.personal.photo ? (
                          <img
                            src={resumeData.personal.photo}
                            alt="Profile"
                            className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center font-bold">
                            <User className="w-5 h-5" />
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Profile Photo</p>
                          <p className="text-[11px] text-slate-500">
                            {showPhotoEnabled ? 'Visible on preview' : 'Hidden / removed'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <label className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer flex items-center gap-1">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload</span>
                          <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                        </label>

                        <button
                          type="button"
                          onClick={() => setShowPhotoEnabled((v) => !v)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold"
                        >
                          {showPhotoEnabled ? 'Hide Photo' : 'Show Photo'}
                        </button>

                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove Photo</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.fullName}
                          onChange={(e) => updatePersonal('fullName', e.target.value)}
                          placeholder="First & Last Name"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Role / Headline
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.jobTitle}
                          onChange={(e) => updatePersonal('jobTitle', e.target.value)}
                          placeholder="Target Role"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={resumeData.personal.email}
                          onChange={(e) => updatePersonal('email', e.target.value)}
                          placeholder="email@example.com"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Phone
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.phone}
                          onChange={(e) => updatePersonal('phone', e.target.value)}
                          placeholder="+91 00000 00000"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.location}
                          onChange={(e) => updatePersonal('location', e.target.value)}
                          placeholder="City, State"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          LinkedIn
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.linkedin}
                          onChange={(e) => updatePersonal('linkedin', e.target.value)}
                          placeholder="linkedin.com/in/username"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          GitHub
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.github}
                          onChange={(e) => updatePersonal('github', e.target.value)}
                          placeholder="github.com/username"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Portfolio / Website
                        </label>
                        <input
                          type="text"
                          value={resumeData.personal.website}
                          onChange={(e) => updatePersonal('website', e.target.value)}
                          placeholder="https://example.com"
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                        Summary
                      </label>
                      <textarea
                        rows={4}
                        value={resumeData.personal.summary}
                        onChange={(e) => updatePersonal('summary', e.target.value)}
                        placeholder="Write your professional summary..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/60">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2">
                        1-Click Role Presets
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { id: 'sde', label: 'Software Engineer' },
                          { id: 'data', label: 'Data / ML' },
                          { id: 'product', label: 'Product & Ops' },
                          { id: 'fresher', label: 'Fresher / Campus' }
                        ].map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => applyRolePreset(p.id)}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold transition-colors"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {atsSuggestions.length > 0 && (
                      <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 space-y-1">
                        <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                          ATS Boost Checklist ({atsScore}%)
                        </p>
                        {atsSuggestions.map((tip, idx) => (
                          <p key={idx} className="text-[11px] text-amber-700 dark:text-amber-200/90">
                            • {tip}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeFormTab === 'experience' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base">Experience</h3>
                      <button
                        type="button"
                        onClick={addExperience}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Experience
                      </button>
                    </div>

                    {resumeData.experience.map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-600">Experience #{idx + 1}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => enhanceExperienceBullets(exp.id)}
                              className="px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold flex items-center gap-1"
                              title="Upgrade bullet points with action verbs"
                            >
                              <Sparkles className="w-3 h-3" />
                              <span>Boost Bullets</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeExperience(exp.id)}
                              className="text-rose-600 hover:bg-rose-50 p-1 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                            placeholder="Role"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                          />
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                            placeholder="Company"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                          />
                          <input
                            type="text"
                            value={exp.location}
                            onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                            placeholder="Location"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                          />
                          <div className="grid grid-cols-2 gap-1.5">
                            <input
                              type="text"
                              value={exp.startDate}
                              onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                              placeholder="Start"
                              className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                            />
                            <input
                              type="text"
                              value={exp.endDate}
                              onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                              placeholder="End"
                              className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                            />
                          </div>
                        </div>
                        <textarea
                          rows={3}
                          value={(exp.bullets || []).join('\n')}
                          onChange={(e) => updateExperience(exp.id, 'bullets', e.target.value.split('\n'))}
                          placeholder="One highlight per line..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeFormTab === 'education' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base">Education</h3>
                      <button
                        type="button"
                        onClick={addEducation}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Education
                      </button>
                    </div>

                    {resumeData.education.map((edu, idx) => (
                      <div
                        key={edu.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-600">Education #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => removeEducation(edu.id)}
                            className="text-rose-600 hover:bg-rose-50 p-1 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                          placeholder="Degree"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                          placeholder="Institution"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={edu.year}
                            onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                            placeholder="Year"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                          />
                          <input
                            type="text"
                            value={edu.score}
                            onChange={(e) => updateEducation(edu.id, 'score', e.target.value)}
                            placeholder="CGPA / Grade"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeFormTab === 'projects' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base">Projects</h3>
                      <button
                        type="button"
                        onClick={addProject}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Project
                      </button>
                    </div>

                    {resumeData.projects.map((proj, idx) => (
                      <div
                        key={proj.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-600">Project #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => removeProject(proj.id)}
                            className="text-rose-600 hover:bg-rose-50 p-1 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                          placeholder="Project Name"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={proj.tech}
                            onChange={(e) => updateProject(proj.id, 'tech', e.target.value)}
                            placeholder="Tech Stack"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                          />
                          <input
                            type="text"
                            value={proj.link}
                            onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                            placeholder="Link"
                            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={proj.description}
                          onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                          placeholder="Project summary..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeFormTab === 'skills' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-sm mb-2">Skills</h3>
                      <form onSubmit={addSkill} className="flex gap-2 mb-3">
                        <input
                          type="text"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          placeholder="Add skill..."
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                        >
                          Add
                        </button>
                      </form>
                      <div className="flex flex-wrap gap-1.5">
                        {resumeData.skills.map((s, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
                          >
                            {s}
                            <button type="button" onClick={() => removeSkill(idx)} className="hover:text-rose-600">
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm mb-2">Certifications</h3>
                      <form onSubmit={addCert} className="flex gap-2 mb-2.5">
                        <input
                          type="text"
                          value={newCert}
                          onChange={(e) => setNewCert(e.target.value)}
                          placeholder="Add certification..."
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                        >
                          Add
                        </button>
                      </form>
                      <ul className="space-y-1.5">
                        {resumeData.certifications.map((c, idx) => (
                          <li
                            key={idx}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs"
                          >
                            <span>{c}</span>
                            <button
                              type="button"
                              onClick={() =>
                                commitResumeChange((prev) => ({
                                  ...prev,
                                  certifications: prev.certifications.filter((_, i) => i !== idx)
                                }))
                              }
                              className="text-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm mb-2">Languages</h3>
                      <form onSubmit={addLang} className="flex gap-2 mb-2.5">
                        <input
                          type="text"
                          value={newLang}
                          onChange={(e) => setNewLang(e.target.value)}
                          placeholder="Add language..."
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                        >
                          Add
                        </button>
                      </form>
                      <div className="flex flex-wrap gap-1.5">
                        {resumeData.languages.map((l, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium"
                          >
                            {l}
                            <button
                              type="button"
                              onClick={() =>
                                commitResumeChange((prev) => ({
                                  ...prev,
                                  languages: prev.languages.filter((_, i) => i !== idx)
                                }))
                              }
                              className="hover:text-rose-600"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeFormTab === 'layout' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-sm mb-1">Reorder Sections (Drag Handle or Up/Down)</h3>
                      <p className="text-xs text-slate-500 mb-3">
                        Hold & drag the grip handle on any section or tap ↑ Up / ↓ Down to reorder live on your resume.
                      </p>

                      <div ref={sectionListRef} className="space-y-2 select-none">
                        {resumeData.sectionOrder.map((secKey, idx) => {
                          const visible = resumeData.sectionVisibility?.[secKey] !== false;
                          const isBeingDragged = draggedIndex === idx;
                          const isDropTarget = dragOverIndex === idx && draggedIndex !== null && draggedIndex !== idx;

                          return (
                            <div
                              key={secKey}
                              data-section-item
                              draggable
                              onDragStart={(e) => {
                                dragFromRef.current = idx;
                                setDraggedIndex(idx);
                                e.dataTransfer.effectAllowed = 'move';
                                e.dataTransfer.setData('text/plain', String(idx));
                              }}
                              onDragOver={(e) => {
                                e.preventDefault();
                                dragToRef.current = idx;
                                if (dragOverIndex !== idx) setDragOverIndex(idx);
                              }}
                              onDrop={(e) => {
                                e.preventDefault();
                                const from =
                                  dragFromRef.current !== null
                                    ? dragFromRef.current
                                    : Number(e.dataTransfer.getData('text/plain'));
                                if (!Number.isNaN(from) && from !== idx) {
                                  reorderSections(from, idx);
                                  showToast('Section order updated!');
                                }
                                dragFromRef.current = null;
                                dragToRef.current = null;
                                setDraggedIndex(null);
                                setDragOverIndex(null);
                              }}
                              onDragEnd={() => {
                                dragFromRef.current = null;
                                dragToRef.current = null;
                                setDraggedIndex(null);
                                setDragOverIndex(null);
                              }}
                              className={`p-3 rounded-2xl border flex items-center justify-between gap-2 transition-all duration-150 ${
                                isBeingDragged
                                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/80 shadow-lg scale-[1.02] z-10'
                                  : isDropTarget
                                  ? 'border-dashed border-2 border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <button
                                  type="button"
                                  onPointerDown={(e) => handlePointerDragStart(e, idx)}
                                  onTouchStart={(e) => handlePointerDragStart(e, idx)}
                                  className="p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600 cursor-grab active:cursor-grabbing touch-none"
                                  title="Drag to reorder"
                                >
                                  <GripVertical className="w-4 h-4" />
                                </button>
                                <span className="text-xs font-mono font-bold text-slate-400">#{idx + 1}</span>
                                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                                  {sectionLabels[secKey] || secKey}
                                </span>
                              </div>

                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => toggleSectionVisibility(secKey)}
                                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
                                    visible
                                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                      : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                                  }`}
                                >
                                  {visible ? 'Shown' : 'Hidden'}
                                </button>

                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  onClick={() => moveSection(idx, -1)}
                                  className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-35 hover:bg-indigo-50 active:scale-95"
                                  title="Move Up"
                                >
                                  ↑
                                </button>

                                <button
                                  type="button"
                                  disabled={idx === resumeData.sectionOrder.length - 1}
                                  onClick={() => moveSection(idx, 1)}
                                  className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-35 hover:bg-indigo-50 active:scale-95"
                                  title="Move Down"
                                >
                                  ↓
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm mb-2">Accent Color</h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          '#1e3a8a', '#0f172a', '#4f46e5', '#059669', '#0891b2',
                          '#e11d48', '#7c3aed', '#d97706', '#0d9488', '#b91c1c'
                        ].map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() => setCustomColor(hex)}
                            className={`w-7 h-7 rounded-full border-2 ${
                              (customColor || selectedTemplate.accent) === hex
                                ? 'scale-110 border-slate-900 dark:border-white ring-2 ring-indigo-400'
                                : 'border-white shadow'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                        <button
                          type="button"
                          onClick={() => setCustomColor('')}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800"
                        >
                          Default
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-sm mb-2">Font Family</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: 'Sans', val: 'font-sans' },
                          { label: 'Serif', val: 'font-serif' },
                          { label: 'Mono', val: 'font-mono' }
                        ].map((f) => (
                          <button
                            key={f.val}
                            type="button"
                            onClick={() => setCustomFont(f.val)}
                            className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                              (customFont || selectedTemplate.font) === f.val
                                ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-600'
                                : 'border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1.5">
                        <span>Font Scale</span>
                        <span>{Math.round(fontSizeScale * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0.88"
                        max="1.12"
                        step="0.02"
                        value={fontSizeScale}
                        onChange={(e) => setFontSizeScale(parseFloat(e.target.value))}
                        className="w-full accent-indigo-600"
                      />
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">
                        Backup & Restore Data
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleExportJsonBackup}
                          className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-xs font-bold"
                        >
                          Export JSON
                        </button>
                        <button
                          type="button"
                          onClick={() => jsonImportRef.current?.click()}
                          className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-xs font-bold"
                        >
                          Import JSON
                        </button>
                        <input
                          ref={jsonImportRef}
                          type="file"
                          accept="application/json"
                          onChange={handleImportJsonBackup}
                          className="hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT SECTION: REAL-TIME A4 RESUME PREVIEW */}
            <div
              className={`lg:col-span-7 xl:col-span-7 bg-slate-200/80 dark:bg-slate-950 flex flex-col items-center ${
                mobilePane === 'form' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div className="w-full bg-slate-100 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Live Interactive Preview
                  </span>
                  <span className="text-xs text-slate-500 hidden sm:inline">
                    • Click any text on resume to edit directly or drag sections
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowPageGuide((v) => !v)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      showPageGuide
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950 dark:border-indigo-800 dark:text-indigo-300'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600'
                    }`}
                    title="Toggle 1-Page A4 boundary line"
                  >
                    1-Page Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.max(0.5, +(z - 0.08).toFixed(2)))}
                    className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold w-12 text-center">{Math.round(previewZoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => setPreviewZoom((z) => Math.min(1.1, +(z + 0.08).toFixed(2)))}
                    className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="w-full flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start max-h-[calc(100vh-145px)]">
                <div
                  style={{
                    width: `${794 * previewZoom}px`,
                    minHeight: `${1123 * previewZoom}px`
                  }}
                  className="transition-all duration-150"
                >
                  <div
                    id="ak-a4-print-area"
                    ref={resumePrintRef}
                    style={{
                      width: '794px',
                      minHeight: '1123px',
                      transform: `scale(${previewZoom})`,
                      transformOrigin: 'top left'
                    }}
                    className="relative bg-white shadow-2xl rounded-sm overflow-hidden"
                  >
                    {showPageGuide && (
                      <div
                        style={{ top: '1122px' }}
                        className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-rose-400/80 z-20 flex justify-end pr-2"
                      >
                        <span className="text-[10px] font-bold bg-rose-500 text-white px-2 py-0.5 rounded-b">
                          End of Page 1 (A4)
                        </span>
                      </div>
                    )}
                    <ResumeDocument
                      data={resumeData}
                      template={selectedTemplate}
                      customColor={customColor}
                      customFont={customFont}
                      fontSizeScale={fontSizeScale}
                      showPhotoEnabled={showPhotoEnabled}
                      interactive
                      onUpdatePersonal={updatePersonal}
                      onUpdateExperience={updateExperience}
                      onUpdateEducation={updateEducation}
                      onUpdateProject={updateProject}
                      onReorderSections={(from, to) => {
                        reorderSections(from, to);
                        showToast('Section moved!');
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* MOBILE-APP STYLE FLOATING BOTTOM DOCK */}
      <nav className="sm:hidden fixed bottom-3 inset-x-4 z-40 bg-slate-900/95 backdrop-blur-xl text-white rounded-2xl border border-slate-700/80 shadow-2xl px-2 py-1.5 flex items-center justify-around">
        <button
          type="button"
          onClick={() => {
            setView('editor');
            setMobilePane('preview');
          }}
          className={`flex-1 py-1.5 rounded-xl flex flex-col items-center gap-0.5 text-[11px] font-bold transition-all ${
            view === 'editor' && mobilePane === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-300'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Live Resume</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setView('editor');
            setMobilePane('form');
          }}
          className={`flex-1 py-1.5 rounded-xl flex flex-col items-center gap-0.5 text-[11px] font-bold transition-all ${
            view === 'editor' && mobilePane === 'form' ? 'bg-indigo-600 text-white' : 'text-slate-300'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Form</span>
        </button>

        <button
          type="button"
          onClick={() => setView('gallery')}
          className={`flex-1 py-1.5 rounded-xl flex flex-col items-center gap-0.5 text-[11px] font-bold transition-all ${
            view === 'gallery' ? 'bg-indigo-600 text-white' : 'text-slate-300'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>100 Templates</span>
        </button>
      </nav>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-md">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xl font-extrabold text-white tracking-tight">Patil_Ak resume creator</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                100 resume templates (50 Professional + 50 Stylish), live split editing, drag-and-drop section ordering,
                and instant PDF & editable document export.
              </p>
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-blue-400 text-xs font-semibold">
                  50 Professional Formats
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-purple-400 text-xs font-semibold">
                  50 Stylish Formats
                </span>
              </div>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Founder & Contact</h4>
              <div>
                <p className="text-base font-extrabold text-white">{FOUNDER_INFO.name}</p>
                <p className="text-xs font-semibold text-indigo-300 mt-0.5">{FOUNDER_INFO.role}</p>
              </div>

              <div className="space-y-2 pt-1 text-xs text-slate-300">
                <a
                  href={`mailto:${FOUNDER_INFO.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{FOUNDER_INFO.email}</span>
                </a>
                <a
                  href={`tel:${FOUNDER_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{FOUNDER_INFO.phone}</span>
                </a>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{FOUNDER_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Connect</h4>
              <div className="flex flex-col space-y-2.5 text-xs">
                <a
                  href={FOUNDER_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-slate-200 hover:text-pink-400 transition-all"
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <Instagram className="w-4 h-4 text-pink-500" />
                    <span>Instagram</span>
                  </span>
                  <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                    {FOUNDER_INFO.instagramHandle}
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </a>

                <a
                  href={FOUNDER_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-slate-200 hover:text-white transition-all"
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <Github className="w-4 h-4 text-slate-200" />
                    <span>GitHub</span>
                  </span>
                  <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                    {FOUNDER_INFO.githubHandle}
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </a>

                <a
                  href={FOUNDER_INFO.hackerrank}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-slate-200 hover:text-emerald-400 transition-all"
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <Code className="w-4 h-4 text-emerald-400" />
                    <span>HackerRank</span>
                  </span>
                  <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                    {FOUNDER_INFO.hackerrankHandle}
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} <strong className="text-slate-300">Patil_Ak resume creator</strong> • Founder:{' '}
              <strong className="text-white">{FOUNDER_INFO.name}</strong> ({FOUNDER_INFO.role}).
            </p>
            <p className="text-slate-400">100 Templates • PDF & Editable Document Export</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
