'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Download,
  ArrowRight,
  Zap,
  Lock,
  HardDrive,
  DollarSign,
  AlertCircle,
  TrendingUp,
  Smartphone,
  Eye,
  Layers,
  HelpCircle,
  LayoutDashboard,
  Repeat,
  CreditCard,
  Landmark,
  PieChart,
  Newspaper,
  Check,
  X,
  ChevronDown,
  Minus,
  Sparkles,
} from 'lucide-react';

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

// CountUp: Animated counter that triggers on scroll
function CountUp({
  end,
  duration = 2,
  prefix = '',
  suffix = '',
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Ease-out expo
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(end * easeProgress));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// Reveal: Scroll-triggered fade-in component
function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const directionMap = {
    up: { y: 28, x: 0 },
    down: { y: -28, x: 0 },
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directionMap[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// SectionLabel: Small monospace uppercase label
function SectionLabel({ children, color = '#1E88E5' }: { children: React.ReactNode; color?: string }) {
  return (
    <p
      className="text-xs font-mono uppercase tracking-[0.2em] font-semibold mb-4"
      style={{ color }}
    >
      {children}
    </p>
  );
}

// YourNumberCalculator: Interactive demo calculator
function YourNumberCalculator() {
  const [income, setIncome] = useState(4200);
  const [expenses, setExpenses] = useState(1800);
  const [subscriptions, setSubscriptions] = useState(159);
  const [debt, setDebt] = useState(200);

  const yourNumber = income - expenses - subscriptions - debt;

  return (
    <Card className="bg-[#132F4C]/80 border border-white/10 p-8 backdrop-blur-sm w-full">
      <h3 className="text-xl font-display font-bold mb-2 text-[#B3E5FC]">Calculate Your Number</h3>
      <p className="text-sm text-[#546E8A] mb-8">Try it — this is what the app does</p>

      <div className="space-y-6 w-full">
        {/* Monthly Income */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-[#B3E5FC]">Monthly Income</label>
            <span className="inline-block px-2 py-1 rounded bg-orange-500 text-white text-xs font-bold">${income.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="1000"
            max="15000"
            step="100"
            value={income}
            onChange={(e) => setIncome(parseFloat(e.target.value))}
            className="w-full slider-enhanced"
          />
        </div>

        {/* Monthly Expenses */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-[#B3E5FC]">Monthly Expenses</label>
            <span className="inline-block px-2 py-1 rounded bg-orange-500 text-white text-xs font-bold">−${expenses.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="500"
            max="8000"
            step="50"
            value={expenses}
            onChange={(e) => setExpenses(parseFloat(e.target.value))}
            className="w-full slider-enhanced"
          />
        </div>

        {/* Subscriptions */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-[#B3E5FC]">Subscriptions</label>
            <span className="inline-block px-2 py-1 rounded bg-orange-500 text-white text-xs font-bold">−${subscriptions.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="0"
            max="500"
            step="10"
            value={subscriptions}
            onChange={(e) => setSubscriptions(parseFloat(e.target.value))}
            className="w-full slider-enhanced"
          />
        </div>

        {/* Debt Payments */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-[#B3E5FC]">Debt Payments</label>
            <span className="inline-block px-2 py-1 rounded bg-orange-500 text-white text-xs font-bold">−${debt.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1000"
            step="25"
            value={debt}
            onChange={(e) => setDebt(parseFloat(e.target.value))}
            className="w-full slider-enhanced"
          />
        </div>

        {/* Your Number Result */}
        <div className="pt-6 border-t border-white/10 w-full">
          <p className="text-xs text-[#546E8A] uppercase tracking-wider mb-2">Your Number</p>
          <motion.p
            key={yourNumber}
            className="text-4xl font-mono font-bold text-center"
            style={{
              color: yourNumber > 0 ? '#22C55E' : '#EF4444',
            }}
            animate={{ scale: [0.95, 1] }}
            transition={{ duration: 0.3 }}
          >
            ${yourNumber.toLocaleString()}
          </motion.p>
          <p className="text-xs text-[#B3E5FC] mt-2 text-center">
            {yourNumber > 0
              ? 'This is what you keep each month.'
              : "You're spending more than you earn."}
          </p>
        </div>
      </div>
    </Card>
  );
}

// FinancialQuiz: Interactive 3-question quiz
function FinancialQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState([0, 0, 0]);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      q: 'Do you know exactly how much you keep each month after all expenses?',
      options: [
        { text: 'Yes, to the dollar', score: 0 },
        { text: 'Roughly', score: 1 },
        { text: 'Not really', score: 2 },
        { text: 'No idea', score: 3 },
      ],
    },
    {
      q: 'How many subscriptions are you currently paying for?',
      options: [
        { text: 'I know every one', score: 0 },
        { text: 'Probably 5-10?', score: 1 },
        { text: "I'd have to check", score: 2 },
        { text: "I'm afraid to look", score: 3 },
      ],
    },
    {
      q: 'Could you tell me your net worth right now?',
      options: [
        { text: 'Yes', score: 0 },
        { text: 'Ballpark', score: 1 },
        { text: "I'd need to calculate", score: 2 },
        { text: "I've never calculated it", score: 3 },
      ],
    },
  ];

  const totalScore = scores.reduce((a, b) => a + b, 0);

  const results = [
    {
      title: 'Financial Rockstar',
      color: '#22C55E',
      description: "You're already ahead — LifeMath will sharpen what you know.",
    },
    {
      title: 'Getting There',
      color: '#F59E0B',
      description: 'You have the instincts. LifeMath fills in the blind spots.',
    },
    {
      title: 'Time for Clarity',
      color: '#1E88E5',
      description: 'Most people are here. LifeMath gets you to your number in 60 seconds.',
    },
  ];

  const resultIndex = totalScore <= 2 ? 0 : totalScore <= 5 ? 1 : 2;
  const result = results[resultIndex];

  const handleAnswer = (score: number) => {
    const newScores = [...scores];
    newScores[currentQuestion] = score;
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      {!showResult ? (
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex gap-2 mb-4">
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  className="h-1 flex-1 rounded-full transition-colors"
                  style={{
                    backgroundColor:
                      idx < currentQuestion ? '#1E88E5' : idx === currentQuestion ? '#1E88E5' : '#546E8A',
                  }}
                />
              ))}
            </div>
            <p className="text-xs text-[#546E8A] uppercase tracking-wider">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>

          {/* Question */}
          <h3 className="text-xl font-display font-bold mb-6 text-[#B3E5FC]">{questions[currentQuestion].q}</h3>

          {/* Options */}
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, idx) => (
              <motion.button
                key={idx}
                onClick={() => handleAnswer(option.score)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 text-left rounded-lg border border-white/10 bg-[#132F4C]/40 hover:border-[#1E88E5]/50 transition-colors text-[#B3E5FC]"
              >
                {option.text}
              </motion.button>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="p-8 rounded-xl border border-white/10 text-center"
          style={{
            backgroundColor: `${result.color}10`,
            borderColor: `${result.color}30`,
          }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: `${result.color}20` }}
          >
            <Sparkles size={32} style={{ color: result.color }} />
          </div>
          <h3 className="text-2xl font-display font-bold mb-2" style={{ color: result.color }}>
            {result.title}
          </h3>
          <p className="text-[#B3E5FC] mb-6">{result.description}</p>
          <div className="flex gap-3 flex-col sm:flex-row">
            <Button
              className="flex-1"
              style={{ backgroundColor: result.color }}
              onClick={() => window.location.href = '#download'}
            >
              Get LifeMath Free
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setCurrentQuestion(0);
                setScores([0, 0, 0]);
                setShowResult(false);
              }}
            >
              Retake Quiz
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ============================================================================
// MAIN HOME PAGE
// ============================================================================

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1929] text-white">
      {/* ========== SECTION 1: NAVIGATION ========== */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A1929]/80 backdrop-blur-2xl border-b border-white/10 shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663348993516/RcdoYQMqySgnthYY.png" alt="The LifeMath App" className="w-8 h-8" />
            <span className="font-display font-bold text-lg">The LifeMath App</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[#B3E5FC] hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm text-[#B3E5FC] hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#faq" className="text-sm text-[#B3E5FC] hover:text-white transition-colors">
              FAQ
            </a>
          </div>

          <Button className="bg-[#1E88E5] hover:bg-[#1976D2] text-white gap-2 rounded-lg">
            <Download size={16} />
            Download Free
          </Button>
        </div>
      </nav>

      {/* ========== SECTION 2: HERO ========== */}
      <section className="pt-32 pb-24 px-6 border-b border-white/10 relative overflow-hidden">
        {/* Radial gradient background */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(30, 136, 229, 0.08) 0%, transparent 70%)',
          }}
        />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <Reveal direction="up" delay={0}>
              <div className="space-y-6">
                {/* Badge */}
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                  <span className="text-xs font-medium text-[#22C55E] uppercase tracking-wider">
                    Available on iOS & Android — Free
                  </span>
                </motion.div>

                {/* H1 Headline */}
                <h1 className="text-5xl lg:text-6xl font-display font-extrabold leading-tight tracking-tight">
                  You earn money every month. Do you know what you{' '}
                  <span className="bg-gradient-to-r from-[#1E88E5] to-[#06B6D4] bg-clip-text text-transparent">
                    actually keep?
                  </span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg text-[#B3E5FC] leading-relaxed">
                  LifeMath gives you one number — income minus expenses minus subscriptions minus debt. What's left is
                  yours.{' '}
                  <span className="text-white font-medium">You'll know it in 60 seconds.</span>
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button className="bg-[#1E88E5] hover:bg-[#1976D2] text-white gap-2 rounded-xl px-8 py-6 text-base font-semibold cta-dashed">
                    <Download size={20} />
                    Download Free
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/20 text-[#B3E5FC] hover:border-[#1E88E5] hover:text-white rounded-xl px-8 py-6 text-base font-semibold gap-2 cta-dashed"
                  >
                    See How It Works
                    <ArrowRight size={20} />
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="grid grid-cols-2 gap-4 pt-8">
                  <div className="flex items-center gap-3">
                    <Zap size={20} className="text-[#22C55E]" />
                    <span className="text-sm text-[#B3E5FC]">25+ financial tools</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Lock size={20} className="text-[#22C55E]" />
                    <span className="text-sm text-[#B3E5FC]">No bank login</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <HardDrive size={20} className="text-[#22C55E]" />
                    <span className="text-sm text-[#B3E5FC]">Data on your phone</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign size={20} className="text-[#22C55E]" />
                    <span className="text-sm text-[#B3E5FC]">Free forever</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column */}
            <Reveal direction="right" delay={0.15}>
              <YourNumberCalculator />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========== SECTION 3: PROBLEM AGITATION ========== */}
      <section className="py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-4xl">
          <Reveal delay={0}>
            <SectionLabel color="#EF4444">The Real Problem</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
              You've tried the apps. They either want your bank login, cost $100+/year, or you abandoned them after a
              week.
            </h2>
            <p className="text-lg text-[#B3E5FC] mb-12">
              Sound familiar? You're not alone. Here's what most people go through:
            </p>
          </Reveal>

          {/* Problem Cards */}
          <div className="space-y-4">
            {[
              {
                icon: DollarSign,
                color: '#EF4444',
                title: "Expensive subscriptions for basic budgeting",
                desc: "YNAB costs $14.99/mo. Monarch Money is $99/yr. You're paying just to see your own numbers.",
              },
              {
                icon: AlertCircle,
                color: '#F59E0B',
                title: "Bank login feels risky",
                desc: "Most finance apps require linking your bank. That's a security trade-off many people aren't comfortable with.",
              },
              {
                icon: TrendingUp,
                color: '#8B5CF6',
                title: "Spreadsheets get abandoned in 2 weeks",
                desc: "You start strong, enter everything meticulously. Then life happens, and the spreadsheet collects dust.",
              },
              {
                icon: Eye,
                color: '#06B6D4',
                title: "Bank apps show spending, not clarity",
                desc: "Your bank shows transactions. It doesn't calculate what you actually keep after everything is paid.",
              },
              {
                icon: Smartphone,
                color: '#EC4899',
                title: "Financial tools scattered everywhere",
                desc: "One app for debt, another for budgets, a website for mortgage math. None of them talk to each other.",
              },
              {
                icon: HelpCircle,
                color: '#1E88E5',
                title: "No app answers the one question that matters",
                desc: "\"What do I actually keep each month?\" That's the metric. And until now, no app gave it to you simply."
              },
            ].map((problem, idx) => {
              const IconComponent = problem.icon;
              return (
                <Reveal key={idx} delay={idx * 0.04}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-xl bg-[#132F4C]/60 border border-white/8 hover:border-white/15 transition-colors cursor-default"
                  >
                    <div className="flex gap-4">
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${problem.color}15` }}
                      >
                        <IconComponent size={24} style={{ color: problem.color }} />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-[#B3E5FC] mb-1">{problem.title}</h3>
                        <p className="text-sm text-[#546E8A]">{problem.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== SECTION 4: SOLUTION ========== */}
      <section className="py-24 px-6 bg-[#0F2744] border-b border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <Reveal direction="up" delay={0}>
              <div>
                <SectionLabel color="#22C55E">The Solution</SectionLabel>
                <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight">
                  One app.{' '}
                  <span className="bg-gradient-to-r from-[#1E88E5] to-[#06B6D4] bg-clip-text text-transparent">
                    One number.
                  </span>{' '}
                  That's what was missing.
                </h2>
                <p className="text-lg text-[#B3E5FC] mb-8 leading-relaxed">
                  Every calculator, tracker, and planner in LifeMath feeds into a single metric: what you keep each
                  month. Calculate a tip? It updates. Pay off a debt? Watch it climb. Cancel a subscription? See the
                  impact instantly.
                </p>

                {/* Before/After */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-6 rounded-lg bg-red-500/10 border border-red-500/20">
                    <p className="text-xs text-red-400 uppercase tracking-wider font-semibold mb-2">Before</p>
                    <p className="text-lg font-display font-bold text-[#B3E5FC]">Confused</p>
                    <p className="text-sm text-[#546E8A]">No idea what you actually keep</p>
                  </div>
                  <div className="p-6 rounded-lg bg-green-500/10 border border-green-500/20">
                    <p className="text-xs text-green-400 uppercase tracking-wider font-semibold mb-2">After</p>
                    <p className="text-lg font-display font-bold text-[#B3E5FC]">Crystal Clear</p>
                    <p className="text-sm text-[#546E8A]">One number. Total control.</p>
                  </div>
                </div>

                <Button className="bg-[#1E88E5] hover:bg-[#1976D2] text-white gap-2 rounded-lg px-6 py-3">
                  Get Your Number
                  <ArrowRight size={18} />
                </Button>
              </div>
            </Reveal>

            {/* Right Column: Benefit Cards */}
            <Reveal direction="right" delay={0.15}>
              <div className="space-y-4">
                {[
                  {
                    color: '#1E88E5',
                    title: 'Every tool feeds one number',
                    desc: "Subscription tracker, debt calculator, budget planner, loan analyzer — all update your number in real time.",
                  },
                  {
                    color: '#22C55E',
                    title: 'See the impact of every decision',
                    desc: "Cancel Netflix? +$15/mo. Pay $50 extra on debt? See your payoff date move. Every action has a visible result.",
                  },
                  {
                    color: '#8B5CF6',
                    title: 'No bank login. No account. No catch.',
                    desc: "Your financial data stays on your phone. We never see your numbers. We make money from Pro upgrades, not your data.",
                  },
                ].map((benefit, idx) => (
                  <Reveal key={idx} delay={0.15 + idx * 0.05}>
                    <div className="p-6 rounded-xl bg-[#132F4C]/60 border border-white/8 hover:border-white/15 transition-colors">
                      <div className="flex gap-4">
                        <div
                          className="w-1 h-12 rounded-full flex-shrink-0"
                          style={{ backgroundColor: benefit.color }}
                        />
                        <div>
                          <h3 className="font-display font-bold text-[#B3E5FC] mb-2">{benefit.title}</h3>
                          <p className="text-sm text-[#546E8A]">{benefit.desc}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========== SECTION 5: HOW IT WORKS ========== */}
      <section id="how-it-works" className="py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-3xl">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <SectionLabel color="#1E88E5">How It Works</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                Your number in 60 seconds
              </h2>
              <p className="text-lg text-[#B3E5FC]">
                Here's exactly what happens when you open LifeMath for the first time.
              </p>
            </div>
          </Reveal>

          {/* Timeline */}
          <div className="space-y-8">
            {[
              {
                icon: DollarSign,
                time: '0–15 sec',
                title: "Enter your income",
                desc: "One number. How much you bring home each month.",
                color: '#1E88E5',
              },
              {
                icon: Minus,
                time: '15–30 sec',
                title: "Add your expenses",
                desc: "Rent, groceries, utilities — LifeMath adds them up as you go.",
                color: '#1E88E5',
              },
              {
                icon: CreditCard,
                time: '30–45 sec',
                title: "Include subscriptions & debt",
                desc: "Netflix, gym, credit cards. LifeMath helps you find what you've been missing.",
                color: '#1E88E5',
              },
              {
                icon: Sparkles,
                time: '45–60 sec',
                title: "See your number",
                desc: "Your Number appears. You now know exactly what you keep each month.",
                color: '#22C55E',
              },
            ].map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <Reveal key={idx} delay={idx * 0.08}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-6 relative"
                  >
                    {/* Timeline connector */}
                    {idx < 3 && (
                      <div
                        className="absolute left-8 top-16 w-0.5 h-12"
                        style={{
                          background: `linear-gradient(to bottom, ${step.color}50, transparent)`,
                        }}
                      />
                    )}

                    {/* Circle */}
                    <div className="flex-shrink-0">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center border-2"
                        style={{
                          backgroundColor: `${step.color}15`,
                          borderColor: step.color,
                        }}
                      >
                        <IconComponent size={28} style={{ color: step.color }} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="pt-2">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#546E8A] mb-1">{step.time}</p>
                      <h3 className="text-lg font-display font-bold text-[#B3E5FC] mb-2">{step.title}</h3>
                      <p className="text-[#546E8A]">{step.desc}</p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== SECTION 6: CORE FEATURES ========== */}
      <section id="features" className="py-24 px-6 bg-[#0F2744] border-b border-white/10">
        <div className="container mx-auto max-w-6xl">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <SectionLabel color="#1E88E5">Core Features</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                Built for decisions you actually make
              </h2>
              <p className="text-lg text-[#B3E5FC]">
                Six core features that solve real financial problems — not theoretical ones.
              </p>
            </div>
          </Reveal>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {[
              {
                icon: LayoutDashboard,
                color: '#1E88E5',
                title: "Your complete financial life. One screen.",
                desc: "Income, debt progress, budget status, savings goals, loan balances, subscription costs — all updating in real time on a single dashboard."
              },
              {
                icon: Repeat,
                color: '#EC4899',
                title: "The subscriptions you forgot about.",
                desc: "The average person wastes over $100/month on forgotten subscriptions. LifeMath shows every recurring charge in one list so nothing hides."
              },
              {
                icon: CreditCard,
                color: '#22C55E',
                title: "The exact date you'll be debt-free.",
                desc: "Enter your debts. Choose snowball or avalanche strategy. See how an extra $50/month changes your payoff timeline dramatically."
              },
              {
                icon: Landmark,
                color: '#F59E0B',
                title: "What your mortgage actually costs you.",
                desc: "A $300K mortgage at 7% for 30 years costs $418K in interest alone. You deserve to know that before you sign."
              },
              {
                icon: PieChart,
                color: '#8B5CF6',
                title: "Are you on track? One glance tells you.",
                desc: "Set your monthly budget. See spending by category with visual breakdowns. Know if you're ahead or behind — without checking your bank app."
              },
              {
                icon: Newspaper,
                color: '#06B6D4',
                title: "Your weekly financial pulse. Automatically.",
                desc: "Every Monday morning: what changed, goal progress, upcoming bills, spending trends. Your financial life summarized. No effort required."
              },
            ].map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <Reveal key={idx} delay={idx * 0.05}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="p-7 rounded-xl bg-[#132F4C]/60 border border-white/8 hover:border-white/15 transition-colors group"
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${feature.color}15` }}
                    >
                      <IconComponent size={28} style={{ color: feature.color }} />
                    </div>
                    <h3 className="text-lg font-display font-bold text-[#B3E5FC] mb-3">{feature.title}</h3>
                    <p className="text-sm text-[#546E8A] leading-relaxed">{feature.desc}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== SECTION 7: ALL TOOLS GRID ========== */}
      <section className="py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-5xl">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <SectionLabel color="#1E88E5">The Full Toolkit</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-2 tracking-tight">
                <CountUp end={25} suffix="+" /> tools. All free.
              </h2>
              <p className="text-lg text-[#B3E5FC]">
                Every calculator and tracker you need in one app. No more jumping between 6 different apps and websites.
              </p>
            </div>
          </Reveal>

          {/* Tool Categories */}
          <div className="space-y-12">
            {[
              {
                name: 'Everyday Math',
                color: '#1E88E5',
                tools: [
                  'Basic Calculator',
                  'Scientific Calculator',
                  'Tip Calculator',
                  'Discount Calculator',
                  'Unit Converter',
                  'Currency Converter',
                  'Date Calculator',
                  'Unit Price Comparison',
                ],
              },
              {
                name: 'Financial Planning',
                color: '#22C55E',
                tools: ['Compound Interest', 'Retirement / FIRE', 'Salary Calculator', 'Fuel Cost Calculator'],
              },
              {
                name: 'Trackers',
                color: '#F59E0B',
                tools: [
                  'Receipt Vault',
                  'IOU Tracker',
                  'Savings Goals',
                  'Net Worth Tracker',
                  'Multi-Debt Tracker',
                  'My Loans',
                  'Grocery Scanner',
                ],
              },
              {
                name: 'Additional',
                color: '#8B5CF6',
                tools: ['Loan Analyzer', 'Budget Planner', 'Expense Tracker', 'Financial Dashboard'],
              },
            ].map((category, catIdx) => (
              <Reveal key={catIdx} delay={catIdx * 0.08}>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider font-semibold mb-4" style={{ color: category.color }}>
                    {category.name}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {category.tools.map((tool, toolIdx) => (
                      <motion.div
                        key={toolIdx}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                        className="p-3.5 rounded-lg bg-[#132F4C]/60 border border-white/6 hover:border-white/15 transition-colors text-center cursor-default"
                      >
                        <p className="text-xs font-medium text-[#B3E5FC]">{tool}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION 8: COMPARISON TABLE ========== */}
      <section id="comparison" className="py-24 px-6 bg-[#0F2744] border-b border-white/10">
        <div className="container mx-auto max-w-5xl">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <SectionLabel color="#1E88E5">How We Compare</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                LifeMath vs. the alternatives
              </h2>
              <p className="text-lg text-[#B3E5FC]">Feature-by-feature. No spin. Just facts.</p>
            </div>
          </Reveal>

          {/* Comparison Table */}
          <Reveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left text-[#B3E5FC] font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center text-[#1E88E5] font-bold">LifeMath</th>
                    <th className="px-6 py-4 text-center text-[#546E8A]">Monarch Money</th>
                    <th className="px-6 py-4 text-center text-[#546E8A]">YNAB</th>
                    <th className="px-6 py-4 text-center text-[#546E8A]">PocketGuard</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      feature: 'Pricing',
                      lifemath: 'Free / $4.99/mo / $29.99/yr',
                      monarch: '$99/year',
                      ynab: '$14.99/mo',
                      pocketguard: 'Free / $99/yr',
                    },
                    { feature: 'Bank login required', lifemath: '✓ No', monarch: '✗ Yes', ynab: '✗ Yes', pocketguard: '✗ Yes' },
                    { feature: 'Works offline', lifemath: '✓ Yes', monarch: '✗ No', ynab: '✗ No', pocketguard: '✗ No' },
                    { feature: '25+ tools', lifemath: '✓ Yes', monarch: '✗ No', ynab: '✗ No', pocketguard: '✗ No' },
                    { feature: 'Debt calculator', lifemath: '✓ Yes', monarch: '✗ No', ynab: '✗ No', pocketguard: '✓ Yes' },
                    { feature: 'Subscription tracker', lifemath: '✓ Yes', monarch: '✗ No', ynab: '✗ No', pocketguard: '✓ Yes' },
                    { feature: 'Retirement planner', lifemath: '✓ Yes', monarch: '✗ No', ynab: '✗ No', pocketguard: '✗ No' },
                    { feature: 'Generous free tier', lifemath: '✓ Yes', monarch: '✗ No', ynab: '✗ No', pocketguard: '~ Limited' },
                  ].map((row, idx) => (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      viewport={{ once: true, margin: '-50px' }}
                      className="border-b border-white/10 hover:bg-[#132F4C]/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-[#B3E5FC] font-semibold">{row.feature}</td>
                      <td className="px-6 py-4 text-center font-mono text-[#1E88E5] font-bold">{row.lifemath}</td>
                      <td className="px-6 py-4 text-center text-[#546E8A]">{row.monarch}</td>
                      <td className="px-6 py-4 text-center text-[#546E8A]">{row.ynab}</td>
                      <td className="px-6 py-4 text-center text-[#546E8A]">{row.pocketguard}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <p className="text-xs text-[#546E8A] text-center mt-8">
            Comparison based on publicly available App Store listings and official websites as of February 2026. If you
            believe any information is inaccurate, contact us at support@lifemath.app.
          </p>
        </div>
      </section>

      {/* ========== SECTION 9: INTERACTIVE QUIZ ========== */}
      <section className="py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-3xl">
          <Reveal delay={0}>
            <div className="text-center mb-12">
              <SectionLabel color="#8B5CF6">Interactive Quiz</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                How clear is your financial picture?
              </h2>
              <p className="text-lg text-[#B3E5FC]">Answer 3 quick questions. We'll show you where you stand.</p>
            </div>
          </Reveal>

          <FinancialQuiz />
        </div>
      </section>

      {/* ========== SECTION 10: PRICING ========== */}
      <section id="pricing" className="py-24 px-6 bg-[#0F2744] border-b border-white/10">
        <div className="container mx-auto max-w-5xl">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <SectionLabel color="#1E88E5">Simple Pricing</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                The free version does more than most paid finance apps.
              </h2>
              <p className="text-lg text-[#B3E5FC]">No tricks. No hidden fees. No bait-and-switch.</p>
            </div>
          </Reveal>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-full mx-auto">
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                features: [
                  'All 25 tools',
                  '5 receipts',
                  '10 history entries',
                  '2 saved loans',
                  '2 tracked debts',
                  '4 themes',
                  'Ad-free',
                ],
                cta: 'Download Free',
                highlight: false,
              },
              {
                name: 'Pro Monthly',
                price: '$4.99',
                period: '/month',
                features: [
                  'Unlimited everything',
                  'All 11 themes',
                  'Export data',
                  'Priority support',
                  'Ad-free',
                  'Early access to new tools',
                ],
                cta: 'Start Pro',
                highlight: false,
              },
              {
                name: 'Pro Annual',
                price: '$29.99',
                period: '/year',
                badge: 'BEST VALUE',
                features: [
                  'Unlimited everything',
                  'All 11 themes',
                  'Export data',
                  'Priority support',
                  'Ad-free',
                  'Early access to new tools',
                  'Save 50% vs monthly',
                ],
                cta: 'Start Pro Annual',
                highlight: true,
              },
              {
                name: 'Lifetime',
                price: '$79.99',
                period: 'one-time',
                badge: 'NEVER PAY AGAIN',
                features: [
                  'Unlimited everything',
                  'All 11 themes',
                  'Export data',
                  'Priority support',
                  'Ad-free',
                  'Early access to new tools',
                  'Lifetime access',
                  'No recurring charges',
                ],
                cta: 'Get Lifetime',
                highlight: true,
              },
            ].map((plan, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-xl border border-white/20 bg-transparent hover:border-white/40 transition-all h-full flex flex-col"
                >
                  {plan.badge && (
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#1E88E5] text-white text-xs font-semibold uppercase tracking-wider">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-display font-bold text-[#B3E5FC] mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-mono font-bold text-[#1E88E5]">{plan.price}</span>
                    <span className="text-[#546E8A] ml-2">{plan.period}</span>
                  </div>

                  {plan.highlight && (
                    <p className="text-xs text-[#1E88E5] font-semibold mb-6">That's $2.50/month</p>
                  )}

                  <Button
                    className="w-full mb-6 rounded-lg py-3 font-semibold bg-transparent border border-[#1E88E5] text-[#1E88E5] hover:bg-[#1E88E5]/10 transition-all"
                  >
                    {plan.cta}
                  </Button>

                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3 text-sm text-[#B3E5FC]">
                        <Check size={18} className="text-[#22C55E] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION 11: PRIVACY & TRUST ========== */}
      <section className="py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-3xl">
          <Reveal delay={0}>
            <div className="text-center">
              <SectionLabel color="#22C55E">Privacy First</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-8 tracking-tight">
                Your financial data stays on your phone.
              </h2>

              <div className="space-y-6 mb-12 text-left">
                <p className="text-lg text-[#B3E5FC] leading-relaxed">
                  LifeMath doesn't connect to your bank. Doesn't require an account. Doesn't need your email. Your
                  income, expenses, debts, receipts, and budgets are stored locally on your device.
                </p>
                <p className="text-lg text-[#B3E5FC] leading-relaxed">
                  We use anonymous analytics to understand which tools people use most (so we can improve them) and
                  standard purchase processing for Pro subscriptions. We never see your financial numbers. We never sell
                  any data.
                </p>
                <p className="text-lg text-[#B3E5FC] italic">
                  That's not a marketing claim. It's how the app is built.
                </p>
                <p className="text-lg text-[#1E88E5] font-semibold">
                  We make money when you upgrade to Pro. That's it. No ads, no data sales, no hidden fees.
                </p>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {[
                  { icon: Lock, label: 'No bank login' },
                  { icon: HardDrive, label: 'Data on device' },
                  { icon: AlertCircle, label: 'No account' },
                  { icon: Zap, label: 'Works offline' },
                  { icon: Eye, label: 'No ads' },
                ].map((badge, idx) => {
                  const IconComponent = badge.icon;
                  return (
                    <Reveal key={idx} delay={idx * 0.05}>
                      <div className="text-center">
                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                          style={{ backgroundColor: '#22C55E20' }}
                        >
                          <IconComponent size={28} className="text-[#22C55E]" />
                        </div>
                        <p className="text-xs font-medium text-[#B3E5FC]">{badge.label}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========== SECTION 12: SOCIAL PROOF ========== */}
      <section className="py-24 px-6 bg-[#0F2744] border-b border-white/10">
        <div className="container mx-auto max-w-4xl">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <SectionLabel color="#1E88E5">Why People Switch</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                What users discover when they try LifeMath
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "I was paying $180/year for less.",
                desc: "Users of paid budgeting apps discover LifeMath's free tier includes tools they were paying for — debt calculators, subscription trackers, savings goals — at zero cost.",
              },
              {
                title: "I don't trust apps with my bank login.",
                desc: "LifeMath works without connecting to any financial institution. Every number stays on your device. For people who value privacy, that changes everything.",
              },
              {
                title: "I finally know my actual number.",
                desc: "Most people have never calculated what they truly keep each month after everything. LifeMath shows it in 60 seconds — and then keeps it updated as things change.",
              },
            ].map((proof, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-xl bg-[#132F4C]/60 border border-white/10 hover:border-white/15 transition-colors"
                >
                  <h3 className="text-lg font-display font-bold text-[#B3E5FC] mb-3">{proof.title}</h3>
                  <p className="text-sm text-[#546E8A] leading-relaxed">{proof.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SECTION 13: FAQ ========== */}
      <section id="faq" className="py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-3xl">
          <Reveal delay={0}>
            <div className="text-center mb-12">
              <SectionLabel color="#1E88E5">FAQ</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                Questions? We've got answers.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="space-y-3">
              {[
                {
                  q: "Is it really free?",
                  a: "Yes. 25 tools are completely free with no time limit and no account required. LifeMath Pro ($4.99/mo or $29.99/yr) or Lifetime ($79.99 one-time) unlocks unlimited storage, all 11 themes, data export, and priority support.",
                },
                {
                  q: "How is LifeMath different from YNAB or Monarch Money?",
                  a: "LifeMath doesn't require a bank login, works offline, includes 25+ tools (not just budgeting), and costs $0 for the full toolkit. Competitors focus on budgeting only and require bank linking.",
                },
                {
                  q: "Is my financial data safe?",
                  a: "Yes. All your data stays on your device. We never connect to your bank, never require an account, and never see your numbers. We make money from Pro upgrades, not from selling your data.",
                },
                {
                  q: "Does it work offline?",
                  a: "Yes, completely. The only feature that needs internet is the currency converter. Everything else — calculators, trackers, dashboards — works without any connection.",
                },
                {
                  q: "Can I export my data?",
                  a: "Yes, with a Pro subscription. You can export all your financial data as a CSV file anytime.",
                },
                {
                  q: "What happens if I cancel my Pro subscription?",
                  a: "You keep all your data and can still use all 25 free tools. You just lose access to unlimited storage, extra themes, and data export.",
                },
                {
                  q: "Is there an Apple Watch app?",
                  a: "We're building one. For now, LifeMath works on iPhone and Android. Sign up for early access in the app settings.",
                },
                {
                  q: "How do I contact support?",
                  a: "Email us at support@lifemath.app. We respond within 24 hours."
                },
              ].map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border border-white/10 rounded-lg px-6">
                  <AccordionTrigger className="text-[#B3E5FC] hover:text-white py-4 font-display font-bold">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#546E8A] pb-4">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>





      {/* ========== FOOTER ========== */}
      <footer className="py-20 px-6 bg-[#0A1929] border-t border-white/10">
        <div className="container mx-auto max-w-6xl">
          {/* Footer CTA Section */}
          <div className="text-center mb-16 pb-12 border-b border-white/10">
            <Reveal delay={0}>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold mb-4 tracking-tight">
                Ready to know your number?
              </h2>
              <p className="text-lg text-[#B3E5FC] mb-8 max-w-2xl mx-auto">
                Download LifeMath free. No bank login. No account. No catch. Get your number in 60 seconds.
              </p>
              <Button id="download" className="bg-[#1E88E5] hover:bg-[#1976D2] text-white gap-2 rounded-xl px-8 py-6 text-base font-semibold">
                <Download size={20} />
                Download Free
              </Button>
            </Reveal>
          </div>

          {/* Stay Updated Section - Full Width */}
          <div className="py-12 px-8 mb-12 border-t border-b border-white/10 text-center">
            <Reveal delay={0}>
              <h3 className="text-3xl lg:text-4xl font-display font-extrabold mb-3 tracking-tight">
                Stay Updated
              </h3>
              <p className="text-lg text-[#B3E5FC] mb-8 max-w-2xl mx-auto">
                Get early access to new tools and financial tips delivered to your inbox.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const emailInput = (e.target as HTMLFormElement).querySelector('input[name="email"]') as HTMLInputElement;
                  if (emailInput && emailInput.value) {
                    alert(`Thanks for signing up! Check ${emailInput.value} for confirmation.`);
                    (e.target as HTMLFormElement).reset();
                  }
                }}
                className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-4"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-6 py-4 rounded-lg bg-[#132F4C]/60 border border-white/10 text-[#B3E5FC] placeholder-[#546E8A] text-base focus:border-[#1E88E5] focus:outline-none transition-colors"
                />
                <Button
                  type="submit"
                  className="bg-[#1E88E5] hover:bg-[#1976D2] text-white rounded-lg px-8 py-4 text-base font-semibold whitespace-nowrap"
                >
                  Subscribe
                </Button>
              </form>
              <p className="text-sm text-[#546E8A]">
                No spam, ever. Unsubscribe anytime.
              </p>
            </Reveal>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663348993516/RcdoYQMqySgnthYY.png" alt="The LifeMath App" className="w-6 h-6" />
                <span className="font-display font-bold">The LifeMath App</span>
              </div>
              <p className="text-sm text-[#546E8A]">Built in Canada 🇨🇦</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#B3E5FC] uppercase tracking-wider mb-4">Product</p>
              <ul className="space-y-2 text-sm text-[#546E8A]">
                <li>
                  <a href="#features" className="hover:text-[#B3E5FC] transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#B3E5FC] transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#B3E5FC] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#B3E5FC] uppercase tracking-wider mb-4">Legal</p>
              <ul className="space-y-2 text-sm text-[#546E8A]">
                <li>
                  <a href="/privacy" className="hover:text-[#B3E5FC] transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-[#B3E5FC] transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#B3E5FC] uppercase tracking-wider mb-4">Support</p>
              <ul className="space-y-2 text-sm text-[#546E8A]">
                <li>
                  <a href="mailto:support@lifemath.app" className="hover:text-[#B3E5FC] transition-colors">
                    support@lifemath.app
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-xs text-[#546E8A] text-center">
              © 2026 LifeMath. All rights reserved. Made with ❤️ in Canada.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
