import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  Cloud,
  Shield,
  Server,
  GitBranch,
  Terminal,
  Activity,
  Database,
  Globe,
  ArrowRight,
  ExternalLink,
  Mail,
  Linkedin,
  Github,
  Download,
  Search,
  MapPin,
  GraduationCap,
  Award,
  Sparkles,
} from "lucide-react";

// ------------------------------------------------------------
// Single-file portfolio (Next.js / React). Tailwind required.
// ------------------------------------------------------------

const profile = {
  name: "Muhammed Aadhil Rajeeb",
  role: "Cloud Engineer • DevOps",
  email: "aadhilrajeeb@gmail.com",
  linkedin: "https://www.linkedin.com/in/a4dhil",
  github: "https://github.com/Aadhilrajeeb-oss",
  location: "India",
  education: {
    degree: "Master's (MCA)",
    timeline: "2025 — 2027 (Pursuing)",
  },
  tagline:
    "I build reliable cloud infrastructure, automate delivery pipelines, and ship production-ready systems.",
};

const highlights = [
  {
    icon: Cloud,
    title: "Cloud-first infrastructure",
    desc: "Designing scalable, cost-aware architectures on AWS/Azure with security and observability built in.",
  },
  {
    icon: GitBranch,
    title: "CI/CD + automation",
    desc: "GitHub Actions pipelines, IaC, repeatable environments, and fast releases with confidence.",
  },
  {
    icon: Activity,
    title: "Monitoring & reliability",
    desc: "Logs, metrics, alerts, and SLO-minded engineering for systems that stay up.",
  },
];

const skills = {
  Cloud: ["AWS (core services)", "Azure (fundamentals)", "IAM", "VPC / Networking", "Load Balancing", "DNS"],
  DevOps: ["CI/CD", "GitHub Actions", "Docker", "Kubernetes (basics)", "Terraform (basics)", "Linux"],
  Backend: ["Python", "FastAPI", "Flask", "REST APIs", "Auth", "Caching"],
  Data: ["PostgreSQL", "MySQL", "MongoDB", "Redis (basics)"],
  Observability: ["Prometheus", "Grafana", "CloudWatch", "Logging"],
  Tools: ["Git", "Nginx", "VS Code", "Postman"],
};

// 3 strong cloud projects (recruiter-friendly). Replace links later.
const projects = [
  {
    title: "Cloud-Native Portfolio + CI/CD",
    subtitle: "Next.js • GitHub Actions • Vercel",
    impact:
      "A production-grade portfolio deployed with CI/CD, performance budgets, and SEO best practices — treated like a real product.",
    bullets: [
      "Automated build + deploy pipeline with GitHub Actions.",
      "Optimized Lighthouse performance and accessibility.",
      "Versioned releases with clean commits and changelog discipline.",
    ],
    tags: ["Next.js", "Tailwind", "GitHub Actions", "Vercel"],
    github: "https://github.com/Aadhilrajeeb-oss",
    demo: "https://example.com",
  },
  {
    title: "Secure API Deployment on AWS",
    subtitle: "FastAPI • Docker • AWS (EC2 / ALB) • Nginx",
    impact:
      "Containerized REST API deployed behind a reverse proxy with HTTPS, health checks, and structured logging.",
    bullets: [
      "Dockerized FastAPI service with multi-stage builds.",
      "Nginx reverse proxy + health endpoints for uptime.",
      "Hardened security basics: least privilege, firewall rules, secrets handling.",
    ],
    tags: ["AWS", "FastAPI", "Docker", "Nginx"],
    github: "https://github.com/Aadhilrajeeb-oss",
    demo: "https://example.com",
  },
  {
    title: "Monitoring Stack for Microservices",
    subtitle: "Prometheus • Grafana • Alerting",
    impact:
      "A monitoring setup with dashboards and alerts to detect failures early and track service health.",
    bullets: [
      "Prometheus scraping + Grafana dashboards for latency, errors, and saturation.",
      "Alert rules for CPU, memory, and HTTP error spikes.",
      "Runbook-style documentation for incident response.",
    ],
    tags: ["Prometheus", "Grafana", "SRE", "Monitoring"],
    github: "https://github.com/Aadhilrajeeb-oss",
    demo: "https://example.com",
  },
];

const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    status: "Planned",
    note: "Targeting foundational certification to validate cloud fundamentals.",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    status: "Planned",
    note: "Solidifying multi-cloud fundamentals.",
  },
];

const experience = [
  {
    title: "Cloud & DevOps Projects",
    org: "Self-directed (Hands-on)",
    timeline: "2024 — Present",
    bullets: [
      "Built deployment pipelines and deployed containerized apps.",
      "Worked with Linux, networking, reverse proxies, and automation.",
      "Documented projects like production systems (README, architecture, runbooks).",
    ],
  },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function SectionTitle({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: any;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="mt-1 rounded-2xl border border-white/10 bg-white/5 p-2">
        <Icon className="h-5 w-5 text-white/80" />
      </div>
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
        {subtitle ? (
          <p className="mt-1 text-sm text-white/60">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}

function PrimaryButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-medium text-black shadow-sm transition hover:opacity-90"
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </a>
  );
}

function GhostButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10"
    >
      {children}
      <ExternalLink className="h-4 w-4" />
    </a>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur">
      {children}
    </div>
  );
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <span className="text-xs text-white/50">{items.length}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ p }: { p: any }) {
  return (
    <Card>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-base font-semibold text-white">{p.title}</h3>
          <p className="mt-1 text-sm text-white/60">{p.subtitle}</p>
        </div>

        <p className="text-sm leading-relaxed text-white/80">{p.impact}</p>

        <ul className="space-y-2 text-sm text-white/75">
          {p.bullets.map((b: string) => (
            <li key={b} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/50" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {p.tags.map((t: string) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap gap-3">
          <GhostButton href={p.github}>GitHub</GhostButton>
          <PrimaryButton href={p.demo}>Live Demo</PrimaryButton>
        </div>

        <p className="text-xs text-white/40">
          Tip: Replace demo links with your deployed URLs.
        </p>
      </div>
    </Card>
  );
}

export default function Portfolio() {
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => {
      const hay = [p.title, p.subtitle, p.impact, ...(p.tags || [])]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <div className="min-h-screen bg-[#070A12] text-white">
      {/* Top glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-64 bg-[radial-gradient(closest-side,rgba(255,255,255,0.10),rgba(255,255,255,0))]" />

      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        {/* Nav */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
              <Sparkles className="h-5 w-5 text-white/80" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">{profile.name}</p>
              <p className="text-xs text-white/60">{profile.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3">

            <a
              href="#projects"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-7 backdrop-blur">

              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
  <div>
    <p className="text-sm text-white/70">Hi, I’m</p>

    <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
      {profile.name}
    </h1>

    <p className="mt-3 text-base text-white/75 md:text-lg">
      {profile.tagline}
    </p>
  </div>

  {/* Avatar */}
  <div className="flex justify-center md:justify-end">
    <div className="relative h-24 w-24 sm:h-28 sm:w-28 md:h-36 md:w-36">

      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl" />

      {/* Border glass ring */}
      <div className="absolute inset-0 rounded-full border border-white/15 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]" />

      {/* Image */}
      <div className="absolute inset-1 overflow-hidden rounded-full border border-white/10">
        <Image
          src="/Aadhil.jpeg"
          alt="Muhammed Aadhil Rajeeb"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  </div>
</div>


              <div className="mt-5 flex flex-wrap gap-2">
                <Pill>
                  <MapPin className="mr-2 h-3.5 w-3.5" /> {profile.location}
                </Pill>
                <Pill>
                  <GraduationCap className="mr-2 h-3.5 w-3.5" /> {profile.education.degree}
                </Pill>
                <Pill>
                  <Server className="mr-2 h-3.5 w-3.5" /> {profile.education.timeline}
                </Pill>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryButton href={profile.linkedin}>
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </PrimaryButton>
                <GhostButton href={profile.github}>
                  <Github className="h-4 w-4" /> GitHub
                </GhostButton>
                <GhostButton href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" /> Email
                </GhostButton>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-white/70">
                  <span className="font-semibold text-white">Current focus:</span> AWS,
                  CI/CD, Docker, Kubernetes fundamentals, and production deployments.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="grid gap-4">
              {highlights.map((h) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card>
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
                        <h.icon className="h-5 w-5 text-white/80" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{h.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-white/70">
                          {h.desc}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* About */}
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionTitle
              icon={Terminal}
              title="About"
              subtitle="What I bring to a cloud engineering team"
            />
            <Card>
              <div className="space-y-4 text-sm leading-relaxed text-white/75">
                <p>
                  I’m an MCA student (2025–2027) focused on cloud engineering and
                  DevOps. I like building systems the way production teams do:
                  versioned infrastructure, automated deployments, observability,
                  and security basics.
                </p>
                <p>
                  My goal is to join a team where I can work on real deployments,
                  automation, monitoring, and infrastructure — and grow into a
                  strong cloud engineer.
                </p>

                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-white/60">Strength</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Deployment mindset
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-white/60">Strength</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Linux + networking
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-white/60">Strength</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Clean documentation
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="md:col-span-5">
            <SectionTitle
              icon={Shield}
              title="Core Principles"
              subtitle="How I think while building"
            />
            <div className="grid gap-4">
              <Card>
                <p className="text-sm font-semibold text-white">Security basics</p>
                <p className="mt-2 text-sm text-white/70">
                  Least privilege IAM, secure defaults, secrets hygiene, and
                  careful exposure.
                </p>
              </Card>
              <Card>
                <p className="text-sm font-semibold text-white">Automation first</p>
                <p className="mt-2 text-sm text-white/70">
                  If it can be scripted, it should be scripted. Manual steps are
                  bugs waiting to happen.
                </p>
              </Card>
              <Card>
                <p className="text-sm font-semibold text-white">Reliability</p>
                <p className="mt-2 text-sm text-white/70">
                  Health checks, monitoring, and clear rollback paths.
                </p>
              </Card>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="mt-14">
          <SectionTitle
            icon={Database}
            title="Skills"
            subtitle="Tools and technologies I work with"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {Object.entries(skills).map(([k, v]) => (
              <SkillGroup key={k} title={k} items={v} />
            ))}
          </div>

          <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">Note:</span> I’m actively
              strengthening Kubernetes and Terraform and will keep updating this
              portfolio with deeper production projects.
            </p>
          </div>
        </div>

        {/* Projects */}
        <div id="projects" className="mt-14">
          <SectionTitle
            icon={Globe}
            title="Projects"
            subtitle="Cloud projects that demonstrate real engineering"
          />

          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl text-sm text-white/65">
              These are structured like real deployments. Replace placeholders
              with your GitHub repos and live URLs as you complete them.
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-white/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects (AWS, Docker, CI/CD...)"
                className="w-full ... sm:w-[320px] md:w-[360px]"

              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredProjects.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-14">
          <SectionTitle
            icon={Server}
            title="Experience"
            subtitle="Practical, hands-on work"
          />

          <div className="grid gap-4">
            {experience.map((e) => (
              <Card key={e.title}>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">{e.title}</p>
                      <p className="text-sm text-white/60">{e.org}</p>
                    </div>
                    <p className="text-xs text-white/50">{e.timeline}</p>
                  </div>

                  <ul className="space-y-2 text-sm text-white/75">
                    {e.bullets.map((b: string) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-white/50" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-14">
          <SectionTitle
            icon={Award}
            title="Certifications"
            subtitle="(Add as you complete them)"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((c) => (
              <Card key={c.title}>
                <p className="text-sm font-semibold text-white">{c.title}</p>
                <p className="mt-1 text-xs text-white/50">Status: {c.status}</p>
                <p className="mt-3 text-sm text-white/70">{c.note}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-14">
          <SectionTitle
            icon={GraduationCap}
            title="Education"
            subtitle="Academic background"
          />

          <Card>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  {profile.education.degree}
                </p>
                <p className="text-sm text-white/60">{profile.name}</p>
              </div>
              <p className="text-xs text-white/50">{profile.education.timeline}</p>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm text-white/70">
                Add your college name and specialization later. Keeping it clean
                is better than guessing.
              </p>
            </div>
          </Card>
        </div>

        {/* Contact */}
        <div id="contact" className="mt-14">
          <SectionTitle
            icon={Mail}
            title="Contact"
            subtitle="Let’s connect"
          />

          <div className="grid gap-4 md:grid-cols-12">
            <div className="md:col-span-7">
              <Card>
                <p className="text-sm text-white/70">
                  Want to talk about cloud engineering, DevOps, or internship /
                  entry-level roles? I’m available and actively learning.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <PrimaryButton href={`mailto:${profile.email}`}>
                    <Mail className="h-4 w-4" /> Email Me
                  </PrimaryButton>
                  <GhostButton href={profile.linkedin}>
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </GhostButton>
                  <GhostButton href={profile.github}>
                    <Github className="h-4 w-4" /> GitHub
                  </GhostButton>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-white/50">Resume</p>
                  <p className="mt-1 text-sm text-white/75">
                    Add a PDF later and link it here.
                  </p>
                  <a
                    href="#"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white underline underline-offset-4 opacity-70 hover:opacity-100"
                  >
                    <Download className="h-4 w-4" /> Download Resume
                  </a>
                </div>
              </Card>
            </div>

            <div className="md:col-span-5">
              <Card>
                <p className="text-sm font-semibold text-white">Quick links</p>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/80 hover:bg-white/10"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4" /> LinkedIn
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <a
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/80 hover:bg-white/10"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4" /> GitHub
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <a
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/80 hover:bg-white/10"
                    href={`mailto:${profile.email}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="flex items-center gap-2">
                      <Mail className="h-4 w-4" /> {profile.email}
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm text-white/70">
                    <span className="font-semibold text-white">Next upgrade:</span>
                    Add a blog section (cloud notes + deployment guides). Recruiters
                    love proof of learning.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-8 text-center text-xs text-white/45 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js +
            Tailwind.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2">
              <Cloud className="h-4 w-4" />
              Cloud-minded. Deployment-ready.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
