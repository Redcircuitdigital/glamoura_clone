import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import howItWorksVideo from './assets/how_it_works.mp4';

import oyibo from './assets/oyibo.mp4';

import testimony1Video from './assets/Testimonials/IMG_6536.MP4';
import testimony2Video from './assets/Testimonials/300k_video_withdrawal.MP4';
import testimony3Image from './assets/Testimonials/300K_withdrawal.jpg';
import testimony4Image from './assets/Testimonials/502k_withdrawal.jpg';
import testimony5Image from './assets/Testimonials/multiple_earnings.jpg';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  Copy,
  LoaderCircle,
  Lock,
  Mail,
  Menu,
  Pause,
  Play,
  Send,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import './styles.css';

const logoUrl = 'https://i.postimg.cc/XvZp3jbT/20260408-184859.png';
const audioUrl = 'https://files.catbox.moe/wi1xcb.mp3';
const popupSoundUrls = ['/popup%20sound.wave', '/popup%20sound.wav', '/popup-sound.wav'];
const assetBase = 'https://glamourlux.net.ng/';
const successRedirectUrl = import.meta.env.VITE_SUCCESS_REDIRECT_URL || '/dashboard';
const whatsappProofLink = import.meta.env.VITE_WHATSAPP_PROOF_LINK || 'https://wa.me/2349021158916';
const defaultActivationAmount = 14000;
const transferStorageKey = 'glamourPaystackTransfer';
const transferReuseMs = 30 * 60 * 1000;
const bankAccountPool = [
  {
    bank_name: import.meta.env.VITE_BANK_ACCOUNT_NAME_ONE || 'WEMA BANK',
    account_name: import.meta.env.VITE_BANK_NAME_ONE || 'NDIDITECH|GLAMOUR ONBOARDING',
    account_number: import.meta.env.VITE_BANK_ACCOUNT_NUMBER_ONE || '9814381589',
  },
  {
    bank_name: import.meta.env.VITE_BANK_ACCOUNT_NAME_TWO || 'PAYSTACK-TITAN',
    account_name: import.meta.env.VITE_BANK_NAME_TWO || 'NDIDITECH|GLAMOUR ONBOARDING',
    account_number: import.meta.env.VITE_BANK_ACCOUNT_NUMBER_TWO || '9790664192',
  },
].filter((account) => account.bank_name && account.account_name && account.account_number);

const popupData = [
  { name: 'Ngozi E.', msg: 'Activated Lifetime Access' },
  { name: 'Idris Nafiu', msg: 'Just withdraw bonus of ₦12,000' },
  { name: 'David K.', msg: 'Just withdrew ₦120,000' },
  { name: 'Aisha M.', msg: 'Earned ₦45,000 from Partnerships' },
  { name: 'Qudus Bashit', msg: 'Just withdraw bonus of ₦12,000' },
  { name: 'Kelvin J.', msg: 'Activated an Account' },
  { name: 'Mama G', msg: 'Just withdraw bonus of ₦12,000' },
  { name: 'Okechukwu M.', msg: 'Just got connected' },
  { name: 'Collins Olaleye', msg: 'Just withdraw bonus of ₦12,000' },
  { name: 'Ruth A.', msg: 'Just withdrew ₦300,000' },
];

const earningItems = [
  ['ACCESS FEE:', '₦14,000 Onboarding fee which is used to create a personalized profile for you.'],
  ['Glam Real-time:', 'Earn ₦3,000 every 15 minutes of active engagement — up to ₦12,000 per hour, with no withdrawal delays.'],
  ['Video Script Writing:', 'Established content creators hire you to write scripts for their videos.'],
  ['Glam Lingua:', 'Teach local languages to European partners and earn ₦2,000 per hour.'],
  ['Glam 9-5 Works:', 'Upload your CV, connect with companies, and get hired within 1 week.'],
  ['Glam Lifestyle:', 'Share videos about your daily activities and earn ₦3,000 per hour.'],
  ['Exclusive Bonus:', 'Enjoy a €5 free daily incentive from partners.'],
];

const resultImages = [
  'https://i.postimg.cc/x8RXbXFc/IMG-20260413-091738-821.jpg',
  'https://i.postimg.cc/3RqSQwZD/IMG-20260413-091740-201.jpg',
  'https://i.postimg.cc/2jsY4jNJ/IMG-20260413-091742-308.jpg',
  'https://i.postimg.cc/FHZQ5jk7/IMG-20260413-091743-380.jpg',
  'https://i.postimg.cc/V62xBg2P/IMG-20260413-091745-513.jpg',
  'https://i.postimg.cc/8C09NwpJ/IMG-20260413-091751-088.jpg',
  'https://i.postimg.cc/hGfZyx9M/IMG-20260413-091752-689.jpg',
  'https://i.postimg.cc/xjKx49zD/IMG-20260413-091757-421.jpg',
];

let popupSound = null;
let popupSoundIndex = 0;
let popupAudioContext = null;

function playFallbackBeep() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!popupAudioContext) {
      popupAudioContext = new AudioContextClass();
    }

    const ctx = popupAudioContext;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch {}
}

function getPopupSound() {
  if (popupSound) return popupSound;

  popupSound = new Audio(popupSoundUrls[popupSoundIndex]);
  popupSound.preload = 'auto';
  popupSound.addEventListener('error', () => {
    if (popupSoundIndex < popupSoundUrls.length - 1) {
      popupSoundIndex += 1;
      popupSound = new Audio(popupSoundUrls[popupSoundIndex]);
      popupSound.preload = 'auto';
    }
  });

  return popupSound;
}

function playPopupSound() {
  const sound = getPopupSound();
  if (!sound) {
    playFallbackBeep();
    return;
  }

  sound.currentTime = 0;
  sound.play().catch(() => {
    playFallbackBeep();
  });
}

function App() {
  const pageFromLocation = () => {
    const hashPath = String(window.location.hash || '').replace(/^#/, '');
    const path = hashPath || window.location.pathname;
    if (path.includes('how-it-works')) return 'how-it-works';
    if (path.includes('payment')) return 'payment';
    if (path.includes('dashboard') || path.includes('register')) return 'register';
    return 'home';
  };

  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activationAmount, setActivationAmount] = useState(defaultActivationAmount);
  const [page, setPage] = useState(pageFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setPage(pageFromLocation());
    };

    const handleHashChange = () => {
      setPage(pageFromLocation());
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem('glamourUser');
    const expiry = localStorage.getItem('glamourSessionExpiry');

    if (savedUser && expiry && Date.now() < Number(expiry)) {
      setUser(JSON.parse(savedUser));
      return;
    }

    localStorage.removeItem('glamourUser');
    localStorage.removeItem('glamourSessionExpiry');
  }, []);

  function completeRegistration(formUser) {
    const expiry = Date.now() + 10 * 60 * 1000;
    localStorage.setItem('glamourUser', JSON.stringify(formUser));
    localStorage.setItem('glamourSessionExpiry', String(expiry));
    setUser(formUser);
  }

  function openRegister() {
    setPage('register');
    window.location.hash = '/register';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openHowItWorks() {
    setPage('how-it-works');
    window.location.hash = '/how-it-works';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openPayment(amount = defaultActivationAmount) {
    setShowModal(false);
    setActivationAmount(amount);
    setPage('payment');
    window.location.hash = '/payment';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDashboard() {
    setPage('register');
    window.location.hash = '/register';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {page === 'home' && <HomePage onRegister={openRegister} onHowItWorks={openHowItWorks} />}
      {page === 'how-it-works' && <HowItWorksPage onRegister={openRegister} onHome={() => setPage('home')} onHowItWorks={openHowItWorks} />}
      {page === 'register' && !user && <RegistrationForm onComplete={completeRegistration} />}
      {page === 'register' && user && <Dashboard user={user} onLockedAction={(amount = defaultActivationAmount) => { setActivationAmount(amount); setShowModal(true); }} />}
      {page === 'payment' && <PaymentPage user={user} amount={activationAmount} onBack={openDashboard} />}
      {showModal && <ActivationModal onClose={() => setShowModal(false)} onActivate={openPayment} />}
    </main>
  );
}

function HomePage({ onRegister, onHowItWorks }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ['Dashboard', '#dashboard'],
    ['Earning Layout', '#earnings'],
    ['How It Works', '/how-it-works'],
    ['Get Started', '#steps'],
    ['Unique Features', '#unique'],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#0D0A06] font-dm text-[#f7efe0]">
      <header className="fixed left-0 top-0 z-40 w-full border-b border-[#f4c62b]/10 bg-[#0D0A06]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-3 font-syne text-xl font-bold">
            <img src={logoUrl} alt="Glamour" className="h-9 w-9 rounded-full object-cover" />
            <span><span className="text-[#FFC919]">G</span>lamour</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/70 md:flex">
            {navItems.map(([label, href]) => (
              href.startsWith('/')
                ? <button key={label} type="button" onClick={onHowItWorks} className="transition hover:text-[#FFC919]">{label}</button>
                : <a key={label} href={href} className="transition hover:text-[#FFC919]">{label}</a>
            ))}
            <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-5 py-2.5 font-semibold text-black">Create an Account</button>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <nav className="mx-5 mb-4 grid gap-3 rounded-2xl border border-white/10 bg-[#170F01] p-4 text-sm text-white/80 md:hidden">
            {navItems.map(([label, href]) => (
              href.startsWith('/')
                ? <button key={label} type="button" onClick={() => { onHowItWorks(); setMenuOpen(false); }} className="text-left">{label}</button>
                : <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-5 py-3 font-semibold text-black">Create an Account</button>
          </nav>
        )}
      </header>

      <section id="dashboard" className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1fr_0.86fr]">
        <div className="soft-reveal">
          <h1 className="font-syne text-[2.55rem] font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Turn Your Lifestyle into Earnings - Monetize Your Social Life
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
            Glamour is a European institution that partners with Africans to showcase your lifestyle, creativity, and daily habits — and get paid for it. Your outfits, routines, cuisine, and culture become your income.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-7 py-4 font-semibold text-[#111] shadow-[0_16px_40px_rgba(255,201,25,0.24)]">Create an Account</button>
            <a href="#status" className="rounded-full border border-[#FFC919]/40 px-7 py-4 font-semibold text-[#FFC919]">Post Status & Earn</a>
          </div>
        </div>
        <div className="soft-reveal relative">
          <video className="aspect-[4/5] w-full rounded-[30px] border border-[#FFC919]/20 object-cover shadow-[0_30px_100px_rgba(0,0,0,0.45)]" src={oyibo} autoPlay  loop playsInline controls />
        </div>
      </section>

      <ImageFeature image={`${assetBase}assets/images/image01.jpg?v=5076acbb`} alt="Glamour Earning Platform" />

      <section id="earnings" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-8 text-center font-syne text-4xl font-bold text-white md:text-5xl">How Earnings Work on Glamour</h2>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <img className="w-full rounded-[28px] object-cover shadow-2xl" src={`${assetBase}assets/images/image03.jpg?v=5076acbb`} alt="Glamour Earning Website" />
          <ul className="grid gap-3">
            {earningItems.map(([title, text]) => (
              <li key={title} className="rounded-2xl border border-[#FFC919]/15 bg-[#170F01] p-4 leading-7 text-white/76">
                <strong className="text-[#FFC919]">{title}</strong> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StorySection id="status" image={`${assetBase}assets/images/image04.jpg?v=5076acbb`} title="Tried Earning from Whatsapp?">
        Just like you post on WhatsApp status about how you feel, where you are, funny memes, and banter tweets, you can do the same on Glamour with Glam status and earn for it. The more eyes on your content, the bigger your rewards.
      </StorySection>

      <StorySection image={`${assetBase}assets/images/image02.jpg?v=5076acbb`} title="Share Your Recipe With Us 😍" reverse>
        As a User on Glamour, your food is global content. Showcase indigenous foods, teach local recipes to European counterparts, and get paid for your people, tribe, culture, and favourite dishes.
      </StorySection>

      <section id="unique" className="mx-auto max-w-5xl px-5 py-16 text-center">
        <h2 className="font-syne text-4xl font-bold text-white md:text-5xl">Glamour Unique User Experience</h2>
        <p className="mt-3 text-white/60">Structural Representation of how each activity on Glamour operates</p>
        <div className="mt-8 rounded-[30px] border border-[#FFC919]/25 bg-[linear-gradient(145deg,#211907,#120d04)] p-6 text-left shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-syne text-3xl font-bold"><span className="text-[#FFC919]">G</span>lamour</p>
            <p className="font-syne text-5xl font-bold text-[#FFC919]">₦14,000</p>
          </div>
          <ul className="mt-6 grid gap-4 text-white/75 md:grid-cols-2">
            {['Instant reward: ₦12,000 sent directly to your bank immediately after activation.', 'High activity earnings: ₦3,000 every 15 minutes of approved engagement.', 'Monetized ScriptWriting: Earn ₦3,000 per hour for writing scripts.', 'Upload Lifestyle Videos: record daily activities and earn ₦3,000 per hour.', 'Premium extras: €6 credit bonus plus exclusive premium entertainment offers.'].map((item) => (
              <li key={item} className="rounded-2xl bg-black/30 p-4">{item}</li>
            ))}
          </ul>
          <button onClick={onRegister} className="mt-7 rounded-full bg-[#FFC919] px-8 py-4 font-semibold text-black">Register</button>
        </div>
      </section>

      <AiBox />
      <StepsSection />
      <TestimonialsSection />

      <section className="mx-auto max-w-5xl px-5 py-16 text-center">
        <h2 className="font-syne text-4xl font-bold text-white"><span className="text-[#FEC722]">Purple Speedy</span> Tells a <span className="text-[#FEC722]">Glamour</span> Story</h2>
        <video className="mt-8 aspect-video w-full rounded-[28px] border border-[#FFC919]/20 object-cover" src={`${assetBase}assets/videos/video01.MP4`} poster={`${assetBase}assets/videos/video02_poster.png`} controls playsInline />
      </section>

      <section className="mx-auto max-w-4xl px-5 py-12 text-center">
        <h2 className="font-syne text-4xl font-bold text-white">Does <span className="text-[#FEC722]">Glamour</span> Really Pays? <span className="text-[#FEC722]">Yes!</span></h2>
        <p className="mt-5 text-lg leading-8 text-white/70">
          Whether skilled or not, experienced or not, Glamour does not need much from you. From showcasing your lifestyle to performing simple activities, Glamour rewards you without complicated conditions.
        </p>
      </section>

      <ResultsSection onRegister={onRegister} />
      <FinalCta onRegister={onRegister} />
      <Footer />
      <JoinPopup />
    </div>
  );
}

function HowItWorksPage({ onRegister, onHome, onHowItWorks }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ['Home', '/'],
    ['Earning Layout', '#earnings'],
    ['How It Works', '#steps'],
    ['Testimonials', '#testimonials'],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#0D0A06] font-dm text-[#f7efe0]">
      <header className="fixed left-0 top-0 z-40 w-full border-b border-[#f4c62b]/10 bg-[#0D0A06]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" onClick={(event) => { event.preventDefault(); onHome(); window.history.pushState({}, '', '/'); }} className="flex items-center gap-3 font-syne text-xl font-bold">
            <img src={logoUrl} alt="Glamour" className="h-9 w-9 rounded-full object-cover" />
            <span><span className="text-[#FFC919]">G</span>lamour</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/70 md:flex">
            {navItems.map(([label, href]) => (
              href === '/'
                ? <button key={label} type="button" onClick={() => { onHome(); window.history.pushState({}, '', '/'); }} className="transition hover:text-[#FFC919]">{label}</button>
                : <a key={label} href={href} className="transition hover:text-[#FFC919]">{label}</a>
            ))}
            <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-5 py-2.5 font-semibold text-black">Create an Account</button>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <nav className="mx-5 mb-4 grid gap-3 rounded-2xl border border-white/10 bg-[#170F01] p-4 text-sm text-white/80 md:hidden">
            {navItems.map(([label, href]) => (
              href === '/'
                ? <button key={label} type="button" onClick={() => { onHome(); window.history.pushState({}, '', '/'); setMenuOpen(false); }} className="text-left">{label}</button>
                : <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-5 py-3 font-semibold text-black">Create an Account</button>
          </nav>
        )}
      </header>

      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1fr_0.86fr]">
        <div className="soft-reveal">
          <h1 className="font-syne text-[2.4rem] font-extrabold leading-[1.05] text-white sm:text-6xl">How Glamour Works From Day One</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">Activate once, complete simple lifestyle tasks, and track your growth from your personal dashboard.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-7 py-4 font-semibold text-[#111] shadow-[0_16px_40px_rgba(255,201,25,0.24)]">Create an Account</button>
            <button onClick={onHowItWorks} className="rounded-full border border-[#FFC919]/40 px-7 py-4 font-semibold text-[#FFC919]">How It Works</button>
          </div>
          <h2 className="mt-5 rounded-2xl border border-[#FFC919]/20 bg-[#170F01] px-4 py-3 font-syne text-lg font-bold leading-7 text-[#ffd86a]">Also watch the attached video for deeper understanding before you activate your account.</h2>
        </div>
        <div className="soft-reveal relative">
          <video className="aspect-[4/5] w-full rounded-[30px] border border-[#FFC919]/20 object-cover shadow-[0_30px_100px_rgba(0,0,0,0.45)]" src={howItWorksVideo} autoPlay  loop playsInline controls />
        </div>
      </section>

      <StepsSection />
    

      <StorySection id="status" image={`${assetBase}assets/images/image04.jpg?v=5076acbb`} title="Tried Earning from Whatsapp?">
        Just like you post on WhatsApp status about how you feel, where you are, funny memes, and banter tweets, you can do the same on Glamour with Glam status and earn for it. The more eyes on your content, the bigger your rewards.
      </StorySection>

      <StorySection image={`${assetBase}assets/images/image02.jpg?v=5076acbb`} title="Share Your Recipe With Us" reverse>
        As a User on Glamour, your food is global content. Showcase indigenous foods, teach local recipes to European counterparts, and get paid for your people, tribe, culture, and favourite dishes.
      </StorySection>

      <section id="unique" className="mx-auto max-w-5xl px-5 py-16 text-center">
        <h2 className="font-syne text-4xl font-bold text-white md:text-5xl">Glamour Unique User Experience</h2>
        <p className="mt-3 text-white/60">Structural Representation of how each activity on Glamour operates</p>
        <div className="mt-8 rounded-[30px] border border-[#FFC919]/25 bg-[linear-gradient(145deg,#211907,#120d04)] p-6 text-left shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-syne text-3xl font-bold"><span className="text-[#FFC919]">G</span>lamour</p>
            <p className="font-syne text-5xl font-bold text-[#FFC919]">₦14,000</p>
          </div>
          <ul className="mt-6 grid gap-4 text-white/75 md:grid-cols-2">
            {['Instant reward: ₦12,000 sent directly to your bank immediately after activation.', 'High activity earnings: ₦3,000 every 15 minutes of approved engagement.', 'Monetized ScriptWriting: Earn ₦3,000 per hour for writing scripts.', 'Upload Lifestyle Videos: record daily activities and earn ₦3,000 per hour.', 'Premium extras: €6 credit bonus plus exclusive premium entertainment offers.'].map((item) => (
              <li key={item} className="rounded-2xl bg-black/30 p-4">{item}</li>
            ))}
          </ul>
          <button onClick={onRegister} className="mt-7 rounded-full bg-[#FFC919] px-8 py-4 font-semibold text-black">Register</button>
        </div>
      </section>
{/* HELLO */}
      <section className="mx-auto max-w-4xl px-5 py-12 text-center">
        <h2 className="font-syne text-4xl font-bold text-white">Does <span className="text-[#FEC722]">Glamour</span> Really Pays? <span className="text-[#FEC722]">Yes!</span></h2>
        <p className="mt-5 text-lg leading-8 text-white/70">
          Whether skilled or not, experienced or not, Glamour does not need much from you. From showcasing your lifestyle to performing simple activities, Glamour rewards you without complicated conditions.
        </p>
      </section>
  <TestimonialsSection />
      <FinalCta onRegister={onRegister} />
      <Footer />
    </div>
  );
}

function ImageFeature({ image, alt }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-8">
      <img className="w-full rounded-[30px] border border-[#FFC919]/15 object-cover shadow-[0_24px_80px_rgba(0,0,0,0.35)]" src={image} alt={alt} />
    </section>
  );
}

function StorySection({ id, image, title, children, reverse = false }) {
  return (
    <section id={id} className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:grid-cols-2">
      <img className={`w-full rounded-[28px] object-cover shadow-2xl ${reverse ? 'md:order-2' : ''}`} src={image} alt={title} />
      <div className="text-left">
        <h2 className="font-syne text-4xl font-bold leading-tight text-white md:text-5xl">{title}</h2>
        <p className="mt-5 text-lg leading-8 text-white/70">{children}</p>
      </div>
    </section>
  );
}

function AiBox() {
  const [answer, setAnswer] = useState('Hi there, what’s your question?');
  const suggestions = [
    ['How do I earn?', 'You earn by sharing lifestyle content, engaging through GlamStatus, writing scripts, teaching languages, and completing partner tasks.'],
    ['What is the fee?', 'The onboarding fee is ₦14,000 and unlocks your profile, dashboard, earning streams, and bonus access.'],
    ['Can I withdraw?', 'Yes. Once your account is activated, unlocked balances can be withdrawn through the dashboard.'],
  ];

  return (
    <section className="mx-auto max-w-[540px] px-5 py-14">
      <h2 className="mb-5 text-center font-syne text-3xl font-bold text-white">Got Any Questions? Ask GlamAi</h2>
      <div className="rounded-[20px] bg-[#170F01] p-5 text-left shadow-xl">
        <p className="text-[22px] font-semibold">Hi there, what’s your question?</p>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {suggestions.map(([question, reply]) => (
            <button key={question} onClick={() => setAnswer(reply)} className="shrink-0 rounded-full bg-[#38342D] px-4 py-2.5 text-sm text-white">
              {question}
            </button>
          ))}
        </div>
        <p className="mt-4 rounded-2xl bg-black/25 p-4 leading-7 text-white/70">{answer}</p>
        <div className="mt-4 flex items-center rounded-full bg-[#38342D] p-2">
          <span className="flex-1 px-3 text-sm text-white/60">Ask AI</span>
          <button onClick={() => setAnswer('GlamAi is ready. Choose any question above to preview the answer.')} className="grid h-9 w-9 place-items-center rounded-full bg-[#FFC919] text-xl font-semibold text-black">+</button>
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  const steps = [
    ['1', 'Create Account', 'Sign up with your basic details in less than 2 minutes.'],
    ['2', 'Activate', 'Complete the one-time ₦14,000 activation to unlock your dashboard.'],
    ['3', 'Earn Daily', 'Post, engage, and complete tasks to start earning on your account.'],
  ];

  return (
    <section id="steps" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-center font-syne text-4xl font-bold text-white md:text-5xl">How It Works</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-white/65">Simple process. No extra setup. Start earning in three steps.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {steps.map(([number, title, text]) => (
          <article key={number} className="rounded-[24px] border border-[#FFC919]/15 bg-[#170F01] p-6 text-left shadow-xl">
            <p className="font-syne text-5xl font-bold text-[#FFC919]">{number}</p>
            <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 leading-7 text-white/64">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TestimonialsLightbox({ item, onClose }) {
  const isVideo = item.type === 'video';
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-2xl">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-2xl font-bold text-white/70 hover:text-white"
          aria-label="Close"
        >✕</button>
        {isVideo ? (
          <video
            className="w-full rounded-[20px] border border-[#FFC919]/20 bg-black"
            src={item.src}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <img
            className="w-full rounded-[20px] border border-[#FFC919]/20 object-contain"
            src={item.src}
            alt={item.title}
          />
        )}
        <p className="mt-3 text-center text-sm font-semibold text-[#FFC919]">{item.title}</p>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const [lightbox, setLightbox] = useState(null);

  const items = [        { type: 'image', src: testimony4Image, title: 'N500,000 Withdrawal ON GLAMOUR', body: '"The withdrawal proof speaks for itself. Glamour delivers exactly what they promise."', credit: 'Glamour Lifestyle' },

    { type: 'video', src: testimony2Video, title: 'Live N600k+ Earnings in 2 weeks', body: 'Watch this live video of a user on glamour who achieved remarkable results in just two weeks.', credit: '- Glamour Lifestyle' },
    { type: 'image', src: testimony3Image, title: 'Withdrawal of N300,000+ & credit alert on Kuda', body: 'Withdrawals on glamour are seamless and quick.', credit: '- Glamour Lifestyle' },
    { type: 'image', src: testimony5Image, title: 'Earning as much as N40,000 within 24 hours', body: 'See how users are achieving significant earnings, within 24 hours on the platform.', credit: '- Glamour Lifestyle' },
  
    { type: 'video', src: testimony1Video, title: 'She got a new iPhone', body: 'This 300 level student managed to get a new iPhone through the platform.' },
];

  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-5 pb-16">
      <h2 className="text-center font-syne text-4xl font-bold text-white md:text-5xl">Testimonials</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-white/65">TESTIMONIALS FROM PEOPLE ALREADY EARNING ON THE PLATFORM</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            onClick={() => setLightbox(item)}
            className="cursor-pointer rounded-[24px] border border-[#FFC919]/15 bg-[#170F01] p-4 text-left shadow-xl transition hover:border-[#FFC919]/40 hover:shadow-[0_0_24px_rgba(255,201,25,0.12)]"
          >
            <div className="relative overflow-hidden rounded-[16px]">
              {item.type === 'video' ? (
                <video
                  className="aspect-video w-full object-cover"
                  src={item.src}
                  playsInline
                />
              ) : (
                <img
                  className="aspect-video w-full object-cover"
                  src={item.src}
                  alt={item.title}
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#FFC919] text-black text-xl font-bold shadow-lg">
                  {item.type === 'video' ? '▶' : '⤢'}
                </span>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/70">{item.body}</p>
            {item.credit && <p className="mt-3 text-sm text-[#FFC919]">{item.credit}</p>}
          </article>
        ))}
      </div>

      {lightbox && <TestimonialsLightbox item={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  );
}

function ResultsSection({ onRegister }) {
  return (
    <section className="py-16 text-center">
      <div className="mx-auto max-w-4xl px-5">
        <h2 className="font-syne text-4xl font-bold text-white md:text-5xl"><span className="text-[#E4BA33]">Everyone</span> can earn real money with <span className="text-[#E4BA33]">Glamour</span></h2>
        <p className="mt-4 text-white/65">Your content has value. It’s time to get paid for it</p>
      </div>
      <div className="mt-8 overflow-hidden">
        <div className="phone-track flex w-max gap-3 px-3">
          {[...resultImages, ...resultImages].map((image, index) => (
            <img key={`${image}-${index}`} src={image} alt="" className="h-[250px] w-[140px] shrink-0 rounded-[18px] object-cover sm:h-[320px] sm:w-[180px]" />
          ))}
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-3xl px-5 text-sm leading-6 text-white/55">
        Earnings vary based on content performance, engagement, and activity. These are real creator results but individual results will differ.
      </p>
      <button onClick={onRegister} className="mt-7 rounded-full bg-[#FFC919] px-8 py-4 font-semibold text-black">Create an Account</button>
    </section>
  );
}

function FinalCta({ onRegister }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="rounded-[30px] bg-[linear-gradient(145deg,#241907,#0f0b04)] p-7 text-center shadow-[0_30px_90px_rgba(0,0,0,0.4)] md:p-12">
        <h2 className="font-syne text-4xl font-bold text-white md:text-5xl">Ready to Earn Your First Euro Today?</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/68">Join 12,000+ Nigerian creators earning Euros on Glamour. Takes 2 minutes to register. First payment possible within 24 hours of activation.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button onClick={onRegister} className="rounded-full bg-[#FFC919] px-8 py-4 font-semibold text-black">Start Your Journey</button>
          <button onClick={onRegister} className="rounded-full border border-[#FFC919]/40 px-8 py-4 font-semibold text-[#FFC919]">Create an Account</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#FFC919]/10 px-5 py-10 text-center">
      <div className="mx-auto max-w-4xl">
        <p className="font-syne text-2xl font-bold"><span className="text-[#FFC919]">G</span>lamour</p>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/58">
          Glamour is an innovative ecosystem connecting people, creating opportunities, and rewarding engagement through media, gigs, and skills.
        </p>
        <div className="mt-6 flex justify-center gap-5 text-sm text-white/60">
          <a href="#">Email</a>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Loops</a>
        </div>
        <p className="mt-8 text-xs text-white/38">Built by Dephilantropist Ventures</p>
      </div>
    </footer>
  );
}

function JoinPopup() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const show = () => {
      setVisible(true);
      playPopupSound();
      setTimeout(() => setVisible(false), 3600);
      setIndex((value) => (value + 1) % popupData.length);
    };
    const delay = setTimeout(show, 2500);
    const interval = setInterval(show, 8000);
    return () => {
      clearTimeout(delay);
      clearInterval(interval);
    };
  }, []);

  const person = popupData[index];

  return (
    <div className="pointer-events-none fixed bottom-5 left-0 z-50 flex w-full justify-center px-3">
      <div className={`relative flex w-full max-w-[520px] items-center gap-3 rounded-[10px] bg-[#211907] p-3.5 shadow-2xl transition duration-300 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
        <div className="absolute -top-2.5 left-3 rounded-full bg-[#E63946] px-2.5 py-1 text-[11px] font-medium">Active</div>
        <img src={resultImages[index % resultImages.length]} alt="" className="h-12 w-12 rounded-full border-[3px] border-[#FFD600] object-cover" />
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-sm font-semibold text-[#D9A600]">{person.name}</p>
          <p className="truncate text-[13px] text-white">{person.msg}</p>
        </div>
        <div className="rounded-full bg-[#D9A600] px-3.5 py-1.5 text-[13px] font-medium text-white">Join</div>
      </div>
    </div>
  );
}

function RegistrationForm({ onComplete }) {
  const [values, setValues] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const { name, username, email, password } = values;

    if (!name || !username || !email || !password) {
      setError('Please fill all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setStatus('processing');
    setTimeout(() => setStatus('success'), 1500);
    setTimeout(() => onComplete(values), 2700);
  }

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-[520px] flex-col px-[18px] py-6 text-left sm:justify-center sm:py-10">
      <img className="mb-5 h-10 w-10 object-contain" src={logoUrl} alt="Glamour" />
      <h1 className="mb-1.5 text-[28px] font-bold leading-tight tracking-normal">Sign Up</h1>
      <p className="mb-7 text-sm text-white/60">Create your professional Glamour account.</p>

      <form onSubmit={handleSubmit} className="space-y-[18px]">
        <FormInput icon={User} label="FULL NAME" name="name" placeholder="John Doe" value={values.name} onChange={updateField} />
        <FormInput icon={Users} label="USERNAME" name="username" placeholder="@glamour_pro" value={values.username} onChange={updateField} />
        <FormInput icon={Mail} label="EMAIL ADDRESS" name="email" type="email" placeholder="name@example.com" value={values.email} onChange={updateField} />
        <FormInput icon={Lock} label="PASSWORD" name="password" type="password" placeholder="••••••••" value={values.password} onChange={updateField} />

        {error && <p className="rounded-2xl border border-yellow-400/20 bg-yellow-400/10 px-4 py-3 text-sm text-yellow-200">{error}</p>}

        <button
          className="mt-[30px] w-full rounded-[30px] bg-[linear-gradient(145deg,#FFC919,#e6b800)] p-4 text-sm font-semibold text-[#111] transition active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
          disabled={status !== 'idle'}
        >
          {status === 'processing' ? 'Processing registration...' : status === 'success' ? 'Registration successful' : 'Complete Registration →'}
        </button>
      </form>

      <p className="mt-5 text-center text-[13px] leading-relaxed text-white/60">
        By creating your account, you agree to our Terms & Privacy Policy
      </p>
    </section>
  );
}

function FormInput({ icon: Icon, label, ...inputProps }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs tracking-[1px] text-white/60">{label}</span>
      <span className="flex items-center gap-2.5 rounded-[20px] border border-[#ffc919]/20 bg-[#0d0d0d] px-4 py-3.5">
        <Icon className="h-[18px] w-[18px] shrink-0 fill-[#FFC919]/20 text-[#FFC919]/80" strokeWidth={2.2} />
        <input
          className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/35"
          minLength={inputProps.type === 'password' ? 6 : undefined}
          required
          {...inputProps}
        />
      </span>
    </label>
  );
}

function Dashboard({ user, onLockedAction }) {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section className="fixed inset-0 overflow-y-auto bg-[#0A0702] px-[18px] pb-6 pt-[70px] text-white">
      <LivePopup />
      <div className="mx-auto w-full max-w-[520px]">
        <header className="mb-5 flex items-center justify-between">
          <button onClick={onLockedAction} className="flex items-center gap-2 text-lg font-semibold">
            <Menu className="h-5 w-5" /> Glamour
          </button>
          <button onClick={onLockedAction} aria-label="Open menu" className="grid h-9 w-9 place-items-center">
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <section className="relative rounded-[20px] bg-[#FEC722] px-4 py-[18px] text-[#111] shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between gap-4">
            <div className="text-left">
              <h2 className="text-base font-semibold">Welcome {user.name}</h2>
              <p className="mt-1.5 text-xs opacity-60">Dashboard</p>
            </div>
            <div className="flex items-center gap-2">
              <img src={logoUrl} alt="Profile" className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="text-xs">Premium</p>
                <p className="font-semibold">NGN</p>
              </div>
            </div>
          </div>
        </section>

        <BalanceStack activeCard={activeCard} onAdvance={() => setActiveCard((activeCard + 1) % 3)} onLockedAction={onLockedAction} />
        <section className="mt-5 rounded-[20px] border border-[#FFC919]/20 bg-[#170F01] p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FFC919]/10">
              <Lock className="h-5 w-5 text-[#FFC919]" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">Account Locked</p>
              <p className="mt-1 text-sm leading-6 text-white/70">Your account is currently locked. Click the Activate button to activate your account and unlock full access.</p>
              <button onClick={() => onLockedAction(defaultActivationAmount)} className="mt-3 rounded-full bg-[#FFC919] px-4 py-2 text-sm font-semibold text-black">Activate Account</button>
            </div>
          </div>
        </section>
        <MusicWidget />
        <ReferralBox username={user.username} onLockedAction={onLockedAction} />
      </div>
    </section>
  );
}

function LivePopup() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const item = popupData[index];

  useEffect(() => {
    const show = () => {
      setVisible(true);
      playPopupSound();
      setTimeout(() => setVisible(false), 3200);
      setIndex((current) => (current + 1) % popupData.length);
    };

    const initial = setTimeout(show, 2000);
    const interval = setInterval(show, 5000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute left-0 top-2.5 z-30 flex w-full justify-center">
      <div className={`flex w-[92%] max-w-[500px] items-center gap-2.5 rounded-[40px] bg-[linear-gradient(145deg,#6F442C,#251A08)] px-3.5 py-3 shadow-[0_8px_25px_rgba(0,0,0,0.3)] ${visible ? 'animate-slide-down' : 'animate-slide-up'}`}>
        <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#F9CB37] font-semibold text-white">{item.name.charAt(0)}</div>
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-sm font-semibold">{item.name}</p>
          <p className="truncate text-[13px] text-white/80">{item.msg}</p>
        </div>
        <p className="text-xs text-white/60">Just now</p>
      </div>
    </div>
  );
}

function BalanceStack({ activeCard, onAdvance, onLockedAction }) {
  const cards = [
    { title: 'TOTAL INCOME', value: '₦50,000', className: 'bg-[#251A08] text-white' },
    { title: 'EUROPEAN PARTNERSHIP', value: '₦25,000', className: 'bg-[#703D18] text-white' },
    { title: 'LIFESTYLE REWARD', value: '₦25,000', className: 'bg-[#D9A600] text-black' },
  ];

  return (
    <section onClick={onAdvance} className="relative mt-5 h-[200px] cursor-pointer">
      {cards.map((card, index) => {
        const depth = (index - activeCard + cards.length) % cards.length;
        return (
          <article
            key={card.title}
            className={`absolute left-0 flex h-[180px] w-full flex-col justify-between rounded-3xl p-[22px] transition-all duration-300 ${card.className}`}
            style={{ top: depth * 10, zIndex: 3 - depth }}
          >
            <div>
              <h3 className="text-left text-[13px] opacity-70">{card.title}</h3>
              <p className="mt-2.5 text-left text-[35px] font-semibold leading-none">{card.value}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button onClick={(event) => { event.stopPropagation(); onLockedAction(defaultActivationAmount); }} className="rounded-[14px] bg-[#FFC823] p-3 text-sm text-[#111]">Activate</button>
              <button onClick={(event) => { event.stopPropagation(); onLockedAction(); }} className="rounded-[14px] bg-[#FFC823] p-3 text-sm text-[#111]">Withdraw</button>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function MusicWidget() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');

  function togglePlay() {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section className="mt-5 rounded-3xl bg-[#251A08] p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-white/70">
        <div className="flex items-center gap-1.5">
          <SpotifyMark />
          <span>Spotify</span>
        </div>
        <span>PLAY TO LISTEN</span>
      </div>
      <div className="flex items-center gap-2.5">
        <img className="h-[70px] w-[70px] rounded-[14px] object-cover" src={logoUrl} alt="" />
        <div className="min-w-0 flex-1 text-left">
          <h3 className="truncate text-lg font-semibold">Purple Speedy</h3>
          <p className="mb-2.5 text-[13px] text-white/60">Glamour Explained</p>
          <div className="flex items-center gap-2 text-[11px] text-white/70">
            <span>{currentTime}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-[#FFC919]" style={{ width: `${progress}%` }} />
            </div>
            <span>{duration}</span>
          </div>
        </div>
        <button onClick={togglePlay} className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border border-white/20" aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
        </button>
      </div>
      <audio
        ref={audioRef}
        src={audioUrl}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
          setCurrentTime(formatTime(audio.currentTime));
        }}
        onLoadedMetadata={(event) => setDuration(formatTime(event.currentTarget.duration))}
        onPause={() => setIsPlaying(false)}
      />
    </section>
  );
}

function ReferralBox({ username, onLockedAction }) {
  const cleanUsername = useMemo(() => username.replace(/^@/, ''), [username]);
  return (
    <section className="mt-[22px] rounded-[26px] bg-[linear-gradient(145deg,#141008,#1c1408)] p-[18px] shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
      <h3 className="mb-3 text-left text-xs tracking-[0.5px] text-white/60">YOUR PRIVATE NETWORK LINK</h3>
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 truncate rounded-[18px] bg-black p-3.5 text-left text-xs text-white/70">
          https://glamourlux.net.ng/?ref={cleanUsername || 'user'}
        </p>
        <button onClick={onLockedAction} className="grid h-[45px] w-[45px] shrink-0 place-items-center rounded-[14px] bg-[#FFC919]/10 active:scale-90" aria-label="Copy referral link">
          <Copy className="h-[22px] w-[22px] text-[#FFC919]" />
        </button>
      </div>
    </section>
  );
}

function getStoredTransfer(amount) {
  try {
    const saved = JSON.parse(localStorage.getItem(transferStorageKey) || 'null');
    if (!saved) return null;

    const expiresAt = Date.parse(saved.expires_at);
    const isReusable = Number(saved.amount) === Number(amount)
      && saved.reference
      && saved.account_number
      && saved.bank_name
      && saved.account_name
      && Number.isFinite(expiresAt)
      && expiresAt > Date.now()
      && expiresAt - Date.now() <= transferReuseMs;

    if (isReusable) return saved;
    localStorage.removeItem(transferStorageKey);
    return null;
  } catch {
    localStorage.removeItem(transferStorageKey);
    return null;
  }
}

function saveTransfer(transaction) {
  const stored = {
    reference: transaction.reference,
    account_number: transaction.account_number,
    bank_name: transaction.bank_name,
    account_name: transaction.account_name,
    amount: transaction.amount,
    expires_at: transaction.expires_at,
  };
  localStorage.setItem(transferStorageKey, JSON.stringify(stored));
  return stored;
}

function createFrontendTransfer(amount) {
  const selectedAccount = bankAccountPool[Math.floor(Math.random() * bankAccountPool.length)] || bankAccountPool[0];

  return {
    reference: `glamour-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    account_number: selectedAccount.account_number,
    bank_name: selectedAccount.bank_name,
    account_name: selectedAccount.account_name,
    amount,
    expires_at: new Date(Date.now() + transferReuseMs).toISOString(),
  };
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));
}

function formatCountdown(totalSeconds) {
  const seconds = Math.max(0, totalSeconds);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function buildWhatsAppProofLink(user, transaction) {
  const message = [
    'Hello i have paid for my glamour registration,',
    `my name: ${user?.name || ''}`,
    `email: ${user?.email || ''}`,
    'phone:',
    `and receipt: ${transaction?.reference || ''}`,
  ].join(' ');

  const separator = whatsappProofLink.includes('?') ? '&' : '?';
  return `${whatsappProofLink}${separator}text=${encodeURIComponent(message)}`;
}

function PaymentPage({ user, amount, onBack }) {
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [proofOpen, setProofOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const amountToPay = Number(amount || defaultActivationAmount);
  const proofLink = buildWhatsAppProofLink(user, transaction);

  async function initiateTransfer({ forceNew = false } = {}) {
    setError('');
    setLoading(true);
    localStorage.removeItem(transferStorageKey);

    try {
      const nextTransaction = createFrontendTransfer(amountToPay);
      setTransaction(saveTransfer(nextTransaction));
    } catch {
      setError('Unable to prepare bank transfer details. Please refresh and try again.');
    } finally {
      setLoading(false);
    }
  }

  async function copyAccountNumber() {
    if (!transaction?.account_number) return;
    await navigator.clipboard.writeText(transaction.account_number);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  useEffect(() => {
    initiateTransfer();
  }, [amountToPay]);

  useEffect(() => {
    if (!transaction?.expires_at) return undefined;

    const updateCountdown = () => {
      const nextSecondsLeft = Math.max(0, Math.floor((Date.parse(transaction.expires_at) - Date.now()) / 1000));
      setSecondsLeft(nextSecondsLeft);
      if (nextSecondsLeft === 0) {
        localStorage.removeItem(transferStorageKey);
        setTransaction(null);
        setError('This transfer account has expired. Generating a new transfer account...');
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [transaction?.expires_at]);

  useEffect(() => {
    if (loading || transaction) return undefined;
    const retry = setTimeout(() => {
      initiateTransfer({ forceNew: true });
    }, 2000);
    return () => clearTimeout(retry);
  }, [loading, transaction, amountToPay]);

  return (
    <section className="min-h-screen bg-[#0A0702] px-4 py-6 text-white">
      <div className="mx-auto flex w-full max-w-[520px] flex-col">
        <button onClick={onBack} className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80">
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="rounded-[26px] border border-[#FFC919]/20 bg-[linear-gradient(145deg,#211605,#0f0b05)] p-5 shadow-[0_26px_70px_rgba(0,0,0,0.42)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="mt-2 text-[28px] font-bold leading-tight">Bank Transfer</h1>
              <p className="mt-2 text-sm leading-6 text-white/62">Transfer the exact amount to the bank account below. A bank account is selected randomly on each refresh.</p>
            </div>
            <img src={logoUrl} alt="Glamour" className="h-12 w-12 rounded-full object-cover" />
          </div>

          <div className="mt-6 rounded-[18px] bg-[#FFC919] p-4 text-[#111]">
            <p className="text-xs font-semibold opacity-70">Amount to pay</p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <p className="text-[34px] font-bold leading-none">{formatCurrency(amountToPay)}</p>
              <p className="pb-1 text-xs font-semibold">NGN</p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 rounded-[16px] border border-[#FFC919]/20 bg-[#FFC919]/10 p-3 text-sm font-semibold text-[#FFC919]">
            <Banknote className="h-4 w-4" />
            Bank transfer only
          </div>

          <div className="mt-4 rounded-[16px] border border-red-500/35 bg-red-500/12 p-3 text-left text-sm leading-6 text-red-100">
            <strong className="block text-red-300">Warning</strong>
            For faster account activation and unlock, do not pay with OPay Bank.
          </div>

          {loading ? (
            <div className="mt-5 grid min-h-[220px] place-items-center rounded-[20px] border border-white/10 bg-black/24 p-6 text-center">
              <div>
                <LoaderCircle className="mx-auto h-8 w-8 animate-spin text-[#FFC919]" />
                <p className="mt-3 text-sm text-white/70">Selecting a bank account for your payment...</p>
              </div>
            </div>
          ) : transaction ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-[20px] border border-white/10 bg-black/28 p-4">
                <p className="text-xs tracking-[1px] text-white/50">TRANSFER DETAILS</p>
                <div className="mt-4 space-y-3 text-sm">
                  <PaymentDetail label="Bank name" value={transaction.bank_name} />
                  <PaymentDetail label="Account name" value={transaction.account_name} />
                  <PaymentDetail label="Account number" value={transaction.account_number} />
                  <PaymentDetail label="Amount" value={formatCurrency(transaction.amount)} />
                  <PaymentDetail label="Reference" value={transaction.reference} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={copyAccountNumber} className="flex items-center justify-center gap-2 rounded-[16px] bg-[#FFC919] p-3 text-sm font-semibold text-[#111]">
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied' : 'Copy account'}
                </button>
                <button type="button" onClick={() => setProofOpen(true)} className="flex items-center justify-center gap-2 rounded-[16px] border border-[#FFC919]/25 bg-[#FFC919]/10 p-3 text-sm font-semibold text-[#FFC919]">
                  <Send className="h-4 w-4" />
                  I have made this payment
                </button>
              </div>

              <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-3 text-center">
                <p className="text-xs text-white/50">Account expires in</p>
                <p className="mt-1 font-syne text-2xl font-bold text-[#FFC919]">{formatCountdown(secondsLeft)}</p>
              </div>

              <div className="flex items-center gap-2 rounded-[16px] border border-emerald-400/15 bg-emerald-400/8 p-3 text-left text-xs leading-5 text-emerald-100/82">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" />
                After payment, send your proof on WhatsApp for manual confirmation and account unlock.
              </div>
            </div>
          ) : (
            <div className="mt-5 grid min-h-[160px] place-items-center rounded-[20px] border border-white/10 bg-black/24 p-6 text-center">
              <div>
                <LoaderCircle className="mx-auto h-7 w-7 animate-spin text-[#FFC919]" />
                <p className="mt-3 text-sm text-white/70">Selecting another bank account automatically...</p>
              </div>
            </div>
          )}

          {error && (
            <p className="mt-4 rounded-[16px] border border-red-400/20 bg-red-400/10 p-3 text-center text-sm text-red-100">
              {error}
            </p>
          )}
        </div>
      </div>

      {proofOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-[10px]">
          <div className="w-full max-w-[420px] rounded-[26px] border border-[#FFC919]/20 bg-[linear-gradient(145deg,#211605,#0f0b05)] p-5 text-center shadow-[0_26px_70px_rgba(0,0,0,0.55)]">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#FFC919]/10">
              <Send className="h-7 w-7 text-[#FFC919]" />
            </div>
            <h2 className="mt-4 text-xl font-semibold">Send Payment Proof</h2>
            <p className="mt-2 text-sm leading-6 text-white/62">Send your name, email, phone number, and receipt on WhatsApp so your registration can be confirmed.</p>
            <div className="mt-5 grid gap-3">
              <a href={proofLink} target="_blank" rel="noreferrer" className="rounded-[30px] bg-[linear-gradient(145deg,#25D366,#18b756)] p-4 text-[15px] font-semibold text-white transition active:scale-[0.97]">
                Send Proof on WhatsApp
              </a>
              <button type="button" onClick={() => setProofOpen(false)} className="rounded-[30px] border border-white/10 bg-white/[0.04] p-3 text-sm font-semibold text-white/70">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PaymentDetail({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-white/50">{label}</span>
      <span className="text-right font-semibold text-white">{value}</span>
    </div>
  );
}

function ActivationModal({ onClose, onActivate }) {
  const [opening, setOpening] = useState(false);

  function activate() {
    setOpening(true);
    setTimeout(() => {
      onActivate(defaultActivationAmount);
      setOpening(false);
    }, 350);
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-5 backdrop-blur-[10px]">
      <div onClick={(event) => event.stopPropagation()} className="animate-pop-in w-full max-w-[420px] rounded-[28px] bg-[linear-gradient(145deg,#1c1408,#0f0b05)] px-[22px] py-7 text-center text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div className="mx-auto mb-[18px] grid h-20 w-20 place-items-center rounded-full bg-[#FFC919]/10">
          <Lock className="h-9 w-9 fill-[#FFC919]/20 text-[#FFC919]" />
        </div>
        <h2 className="mb-2.5 text-[22px] font-semibold">Activate Account</h2>
        <p className="mb-[22px] text-sm leading-relaxed text-white/70">
          You currently have a €7.64 balance. To withdraw funds and access all premium features, please complete your one-time activation.
        </p>
        <button onClick={activate} disabled={opening} className="w-full rounded-[30px] bg-[linear-gradient(145deg,#FFC919,#e6b800)] p-4 text-[15px] font-semibold text-[#111] transition active:scale-[0.97] disabled:opacity-80">
          {opening ? 'Opening...' : 'Activate Now - ₦14,000'}
        </button>
      </div>
    </div>
  );
}

function SpotifyMark() {
  return (
    <svg className="h-[18px] w-[18px] fill-white" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.52 17.34c-.2.33-.63.44-.96.24-2.63-1.61-5.94-1.98-9.83-1.11-.38.09-.75-.15-.84-.53-.09-.38.15-.75.53-.84 4.23-.95 7.87-.52 10.86 1.27.33.2.44.63.24.97zm1.37-3.05c-.25.4-.77.53-1.17.28-3.01-1.84-7.6-2.37-11.16-1.28-.45.14-.93-.12-1.07-.57-.14-.45.12-.93.57-1.07 4.07-1.25 9.13-.64 12.54 1.44.4.25.53.77.29 1.2zm.12-3.18C15.2 8.7 9.47 8.42 6.03 9.42c-.52.15-1.06-.15-1.21-.67-.15-.52.15-1.06.67-1.21 3.96-1.16 10.34-.84 14.56 1.52.47.26.64.86.38 1.33-.26.47-.86.64-1.33.38z" />
    </svg>
  );
}

function formatTime(time) {
  if (!Number.isFinite(time)) return '0:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
}

createRoot(document.getElementById('root')).render(<App />);
