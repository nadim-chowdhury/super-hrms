import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: "👥",
    title: "Employee Management",
    description:
      "Complete employee lifecycle from onboarding to offboarding with rich profiles, org charts, and department tracking.",
  },
  {
    icon: "📅",
    title: "Attendance & Time",
    description:
      "One-click clock in/out, automatic timesheets, overtime calculation, and location-based tracking.",
  },
  {
    icon: "🌴",
    title: "Leave Management",
    description:
      "Configurable leave policies, auto balance calculation, approval workflows, and team calendar view.",
  },
  {
    icon: "💰",
    title: "Payroll & Compensation",
    description:
      "Multi-currency payroll runs, salary structures, tax deductions, and one-click payslip generation.",
  },
  {
    icon: "🎯",
    title: "CRM Pipeline",
    description:
      "Visual Kanban deal boards, lead scoring, contact management, and quotation builder in one place.",
  },
  {
    icon: "📊",
    title: "Reports & Analytics",
    description:
      "Real-time dashboards, exportable reports, department analytics, and revenue trend tracking.",
  },
  {
    icon: "🔍",
    title: "Recruitment Pipeline",
    description:
      "Job posting management, applicant tracking with Kanban board, interview scheduling, and offer letters.",
  },
  {
    icon: "⭐",
    title: "Performance Reviews",
    description:
      "Goal setting, OKR tracking, 360° feedback, competency ratings, and performance improvement plans.",
  },
];

const stats = [
  { value: "48+", label: "Employee Profiles" },
  { value: "25+", label: "CRM Contacts" },
  { value: "10+", label: "Deal Pipelines" },
  { value: "8", label: "Department Views" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 25 employees",
      "Basic HRM modules",
      "Email support",
      "5 GB storage",
      "Monthly reports",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "Everything you need for growing businesses",
    features: [
      "Up to 200 employees",
      "Full HRM + CRM suite",
      "Priority support",
      "50 GB storage",
      "Advanced analytics",
      "API access",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "For large organizations with complex needs",
    features: [
      "Unlimited employees",
      "Full HRM + CRM suite",
      "24/7 dedicated support",
      "Unlimited storage",
      "Custom workflows",
      "SSO & SAML",
      "White-label option",
      "On-premise option",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const testimonials = [
  {
    quote:
      "SuperHRMS transformed how we manage our entire workforce. The payroll module alone saves us 20 hours every month.",
    author: "Sarah Chen",
    role: "VP of People, TechFlow Inc.",
    avatar: "SC",
  },
  {
    quote:
      "The CRM pipeline is incredibly intuitive. Our sales team closed 40% more deals in the first quarter after switching.",
    author: "Marcus Rivera",
    role: "Sales Director, NovaBridge",
    avatar: "MR",
  },
  {
    quote:
      "Finally, one platform for HR and sales. No more switching between 5 different tools. This is a game changer.",
    author: "Priya Sharma",
    role: "COO, Meridian Group",
    avatar: "PS",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              S
            </div>
            <span className="font-semibold text-lg tracking-tight">
              SuperHRMS
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Testimonials
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" render={<Link href="/login" />}>
              Sign In
            </Button>
            <Button size="sm" render={<Link href="/register" />}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-info/6 blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/60 bg-card text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            Now in public beta — free for 14 days
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            One platform for <span className="text-primary">HR</span> and{" "}
            <span className="text-primary">Sales</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Manage your entire workforce and customer pipeline in a single,
            beautiful platform. From hiring to payroll, leads to deals —
            SuperHRMS does it all.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              className="text-base px-8 h-12"
              render={<Link href="/register" />}
            >
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 h-12"
              render={<Link href="/hrm" />}
            >
              View Live Demo
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            No credit card required · 14-day free trial · Cancel anytime
          </p>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-xl border border-border/60 bg-card shadow-2xl overflow-hidden animate-slide-up">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/40 bg-muted/30">
              <div className="size-2.5 rounded-full bg-destructive/60" />
              <div className="size-2.5 rounded-full bg-warning/60" />
              <div className="size-2.5 rounded-full bg-success/60" />
              <span className="ml-3 text-[10px] text-muted-foreground font-mono">
                superhrms.app/dashboard
              </span>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              {/* Mini dashboard mockup */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Total Employees",
                    value: "248",
                    change: "+12%",
                    color: "bg-primary/10 text-primary",
                  },
                  {
                    label: "Active Leaves",
                    value: "18",
                    change: "-5%",
                    color: "bg-warning/10 text-warning",
                  },
                  {
                    label: "Pipeline Value",
                    value: "$1.2M",
                    change: "+28%",
                    color: "bg-success/10 text-success",
                  },
                  {
                    label: "Deals Closed",
                    value: "34",
                    change: "+15%",
                    color: "bg-info/10 text-info",
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-border/40 p-4"
                  >
                    <p className="text-xs text-muted-foreground mb-1">
                      {kpi.label}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">{kpi.value}</span>
                      <span
                        className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${kpi.color}`}
                      >
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Chart placeholder */}
              <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2 rounded-lg border border-border/40 p-4 h-48">
                  <p className="text-xs font-medium mb-3">Revenue Trend</p>
                  <div className="flex items-end gap-2 h-32">
                    {[40, 55, 38, 72, 65, 80, 60, 90, 75, 95, 85, 100].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-primary/20 hover:bg-primary/40 transition-colors"
                          style={{ height: `${h}%` }}
                        />
                      ),
                    )}
                  </div>
                </div>
                <div className="rounded-lg border border-border/40 p-4 h-48">
                  <p className="text-xs font-medium mb-3">Department Split</p>
                  <div className="flex items-center justify-center h-32">
                    <div className="relative size-28">
                      <svg viewBox="0 0 36 36" className="size-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="var(--border)"
                          strokeWidth="3"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="var(--primary)"
                          strokeWidth="3"
                          strokeDasharray="35 65"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="var(--chart-2)"
                          strokeWidth="3"
                          strokeDasharray="25 75"
                          strokeDashoffset="-35"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.5"
                          fill="none"
                          stroke="var(--chart-3)"
                          strokeWidth="3"
                          strokeDasharray="20 80"
                          strokeDashoffset="-60"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border/50 bg-muted/20">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <p className="text-sm font-medium text-primary tracking-wide uppercase">
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Everything your business needs
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From HR operations to sales pipeline management, every tool is
              designed to work together seamlessly.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border/50 bg-card p-6 hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="text-3xl mb-4 block">{feature.icon}</span>
                <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 md:py-28 px-6 bg-muted/20 border-y border-border/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <p className="text-sm font-medium text-primary tracking-wide uppercase">
              How it Works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Up and running in minutes
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Sign up & configure",
                description:
                  "Create your account, set up departments, roles, and import your team in under 10 minutes.",
              },
              {
                step: "02",
                title: "Manage everything",
                description:
                  "Track attendance, process leaves, run payroll, manage leads and close deals — all from one dashboard.",
              },
              {
                step: "03",
                title: "Grow with insights",
                description:
                  "Use real-time analytics and reports to make data-driven decisions and scale your business.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-primary/10 text-primary font-bold text-lg mb-5">
                  {item.step}
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-7 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border/60" />
                )}
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <p className="text-sm font-medium text-primary tracking-wide uppercase">
              Pricing
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Simple, transparent pricing
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              No hidden fees. No surprise charges. Start free and upgrade when
              you need more.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlighted
                    ? "border-primary bg-primary/3 shadow-lg ring-1 ring-primary/20 relative"
                    : "border-border/50 bg-card hover:shadow-md"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-semibold text-lg">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {plan.description}
                  </p>
                </div>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <span className="text-primary text-xs mt-0.5">✓</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className="w-full h-11"
                  render={<Link href="/register" />}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-20 md:py-28 px-6 bg-muted/20 border-y border-border/50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <p className="text-sm font-medium text-primary tracking-wide uppercase">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Loved by teams worldwide
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="rounded-xl border border-border/50 bg-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-warning text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ready to streamline your business?
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Join thousands of companies that manage their teams and customers
            with SuperHRMS. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              className="text-base px-8 h-12"
              render={<Link href="/register" />}
            >
              Get Started for Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 h-12"
              render={<Link href="/hrm" />}
            >
              Try Live Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-3">
                <div className="size-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">
                  S
                </div>
                <span className="font-semibold tracking-tight">SuperHRMS</span>
              </Link>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Modern HR and CRM platform for growing businesses. Manage
                everything from one place.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Product
              </p>
              <ul className="space-y-2">
                {[
                  "HR Management",
                  "CRM Suite",
                  "Payroll",
                  "Recruitment",
                  "Analytics",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#features"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Company
              </p>
              <ul className="space-y-2">
                {["About", "Blog", "Careers", "Contact", "Partners"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Legal
              </p>
              <ul className="space-y-2">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "Cookie Policy",
                  "GDPR",
                  "Security",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} SuperHRMS. All rights reserved.
            </p>
            <div className="flex gap-5">
              {["Twitter", "GitHub", "LinkedIn"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
