import {
  Calculator,
  Check,
  CircleHelp,
  DollarSign,
  Gift,
  Lightbulb,
  MapPin,
  Package,
  PenLine,
  Ruler,
  Scissors,
  ShieldCheck,
  ShoppingCart,
  Tag,
  TrendingDown,
  TrendingUp,
  Truck,
  UserX,
  Wrench,
} from 'lucide-react';
import {
  WhatsAppTestimonial,
  type WhatsAppConversation,
} from './components/WhatsAppTestimonial';

const CHECKOUT_URL = 'https://checkout.escalepay.com/1677314';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const ASSETS = {
  hero: '/src/assets/images/hero_pack_en_1798500940931.jpg',
  library: '/src/assets/images/library_pack_en_1798500943830.jpg',
  models: '/src/assets/images/models_plans_en_1798500949849.jpg',
  modelGuides: [
    {
      src: '/src/assets/images/guide_modern_gate.webp',
      alt: 'Ready-to-build project example 1: modern steel sliding gate with technical drawing',
    },
    {
      src: '/src/assets/images/guide_trailer_digital.webp',
      alt: 'Ready-to-build project example 2: utility trailer built with digital tablet plan',
    },
    {
      src: '/src/assets/images/guide_double_gate.webp',
      alt: 'Ready-to-build project example 3: double-leaf residential gate installation',
    },
    {
      src: '/src/assets/images/guide_braai_en_1798500943687.jpg',
      alt: 'Ready-to-build project example 4: steel braai stand assembly with exploded plan',
    },
    {
      src: '/src/assets/images/guide_trailer_bench.webp',
      alt: 'Ready-to-build project example 5: trailer frame following exact smartphone measurements',
    },
    {
      src: '/src/assets/images/guide_bunk_en_1798500943734.jpg',
      alt: 'Ready-to-build project example 6: loft bed with desk following step-by-step booklet',
    },
    {
      src: '/src/assets/images/guide_gate_weld_en_1798500944541.jpg',
      alt: 'Ready-to-build project example 7: welding sliding gate frame from blueprint sheet',
    },
  ],
  wall: [
    {
      src: '/src/assets/images/wall_trailer_soweto.webp',
      title: 'Trailer — Soweto, Gauteng',
      caption: 'Chassis under construction with the plan open on mobile',
    },
    {
      src: '/src/assets/images/wall_gate_durban.webp',
      title: 'Modern gate — Durban, KZN',
      caption: 'Welding the steel slats following the technical drawing',
    },
    {
      src: '/src/assets/images/wall_loftbed_capetown.webp',
      title: 'Loft bed — Cape Town, Western Cape',
      caption: 'Cutting square tubing for the loft bed and study desk',
    },
    {
      src: '/src/assets/images/wall_braai_pretoria.webp',
      title: 'Braai stand — Pretoria, Gauteng',
      caption: 'Frame halfway done with the build guide right at hand',
    },
    {
      src: '/src/assets/images/wall_doublegate_nelspruit.webp',
      title: 'Double-leaf gate — Mbombela, Mpumalanga',
      caption: 'Assembling the geometric steel panels',
    },
    {
      src: '/src/assets/images/wall_gym_polokwane.webp',
      title: 'Gym equipment — Polokwane, Limpopo',
      caption: 'Cutting steel for the bench press and squat rack',
    },
    {
      src: '/src/assets/images/wall_trolley_eastlondon.webp',
      title: 'Load trolley — East London, Eastern Cape',
      caption: 'Welding the utility frame with the plan on the phone',
    },
  ],
};

const TESTIMONIALS: WhatsAppConversation[] = [
  {
    id: 'wa-1',
    contactName: 'Johan Welder',
    status: 'online',
    avatarSrc: '/src/assets/images/wa_avatar_1.jpg',
    dateLabel: 'Today',
    messages: [
      {
        type: 'text',
        direction: 'in',
        text: "Howzit! Just wanted to say thanks for the plans.\nI bought the pack and already finished my first job using one of the designs in the kit!",
        time: '10:32',
      },
      {
        type: 'photo',
        direction: 'in',
        src: '/src/assets/images/wa_gate_1.jpg',
        alt: 'Black diagonal slat sliding gate built from the plans',
        time: '10:33',
      },
      {
        type: 'text',
        direction: 'in',
        text: 'Built this gate right here.\nThe client loved the finish! Complete plan, spot-on measurements, saved us so much time in the workshop. Already quoting on the next job!',
        time: '10:34',
      },
      {
        type: 'text',
        direction: 'out',
        text: 'Brilliant work, Johan! Really glad the plan helped you out. Wishing you plenty more jobs!',
        time: '10:36',
      },
    ],
  },
  {
    id: 'wa-2',
    contactName: 'Thabo M.',
    status: 'online',
    dateLabel: 'Today',
    messages: [
      {
        type: 'text',
        direction: 'in',
        text: 'Good afternoon! Stopped by to say thanks. This pack was one of the best buys I have made. Now I show clients the designs on my phone, they pick one on the spot and I close the deal. Looks way more professional!',
        time: '16:21',
      },
      {
        type: 'photo',
        direction: 'in',
        src: '/src/assets/images/wa_gate_2.jpg',
        alt: 'Modern charcoal sliding gate with pedestrian door built from the pack',
        time: '16:22',
      },
      {
        type: 'text',
        direction: 'in',
        text: 'This is the design the client chose. All measurements were exact and saved me heaps of time. Worth every Rand!',
        time: '16:22',
      },
      {
        type: 'text',
        direction: 'out',
        text: 'Awesome to hear that! All the best with your next orders and thanks for trusting us!',
        time: '16:26',
      },
    ],
  },
  {
    id: 'wa-3',
    contactName: 'Pieter K.',
    status: 'online',
    dateLabel: 'Today',
    messages: [
      {
        type: 'text',
        direction: 'in',
        text: 'Morning! Just sharing my feedback: the material is top quality!\nThe plans are super detailed and easy to follow. Already knocked out 3 gates this week with exact measurements.',
        time: '11:32',
      },
      {
        type: 'photo',
        direction: 'in',
        src: '/src/assets/images/wa_gate_3.jpg',
        alt: 'Geometric steel driveway gate installed between brick pillars',
        time: '11:33',
      },
      {
        type: 'text',
        direction: 'in',
        text: 'This was the design the client went with. Turned out exactly as planned! Thanks to the blueprints the build flew by and the finish is spotless.',
        time: '11:34',
      },
      {
        type: 'text',
        direction: 'in',
        text: 'Already recommended it to two mates running workshops. Keep up the great work!',
        time: '11:34',
      },
      {
        type: 'text',
        direction: 'out',
        text: 'Morning! What an awesome review! Really happy it is speeding up your day-to-day builds and bringing in more work. Anytime!',
        time: '11:36',
      },
    ],
  },
];

const PROBLEMS = [
  {
    Icon: PenLine,
    title: 'Wasting time drawing',
    description:
      'You spend hours hunched over paper or a computer trying to draw designs from scratch.',
  },
  {
    Icon: CircleHelp,
    title: 'Not sure what to build',
    description:
      'You run short of fresh ideas for steelwork and furniture that local buyers actually want.',
  },
  {
    Icon: TrendingDown,
    title: 'Low profit margins',
    description:
      'You build jobs without knowing the true material cost and end up quoting far too cheap.',
  },
  {
    Icon: UserX,
    title: 'Losing potential clients',
    description:
      'Without a professional catalogue to show, clients lose confidence and pick your competitor.',
  },
];

const INCLUDES = [
  { Icon: Ruler, label: 'Exact measurements for every piece' },
  { Icon: Package, label: 'Complete materials list' },
  { Icon: Scissors, label: 'Detailed cutting plan' },
  { Icon: Lightbulb, label: 'Assembly & finishing tips' },
  { Icon: DollarSign, label: 'Average build cost estimate' },
  { Icon: Tag, label: 'Suggested selling price' },
  { Icon: TrendingUp, label: 'Estimated profit per build' },
];

const BONUSES = [
  {
    Icon: Calculator,
    title: 'BONUS 1',
    description: 'Automatic pricing calculator spreadsheet',
  },
  {
    Icon: Truck,
    title: 'BONUS 2',
    description: 'Steel & hardware supplier directory',
  },
  {
    Icon: Package,
    title: 'BONUS 3',
    description: 'Guide: how much to quote without losing the job',
  },
  {
    Icon: MapPin,
    title: 'BONUS 4',
    description: 'Most requested builds in smaller towns',
  },
];

const ESSENTIAL_PLAN = {
  name: 'ESSENTIAL PLAN',
  previousPriceZar: 247,
  priceZar: 97,
  benefits: [
    'Over 4,000 ready-to-build plans',
    'Guide to presenting furniture to clients',
    'Pricing guide for industrial furniture',
    'The 10 biggest mistakes beginner welders make',
    'Types of steel and their best applications',
    '300 gate designs & plans',
    'Utility trailer plans',
    'Heavy-duty cargo trailer plans',
    'Flatbed & platform trailer plans',
    'Vehicle & bakkie accessory plans',
    '600 industrial furniture designs',
    '500 fast-assembly steel structure plans',
    '50 braai stand & outdoor grill plans',
    'Completion certificate',
    'Lifetime access',
  ],
};

const FAQS = [
  {
    question: 'How do I receive the plans?',
    answer:
      "As soon as your payment is confirmed, you'll receive digital access to the Welders' Treasure Pack straight to your email. Open it from your phone or computer and download the plans whenever you need them.",
  },
  {
    question: 'How long does it take to get access?',
    answer:
      "Access is instant after payment confirmation. Within a few minutes you'll receive the email with your direct link to the library containing over 4,000 plans.",
  },
  {
    question: 'Do I need advanced welding skills?',
    answer:
      "No advanced skills needed. Every plan includes exact measurements, cutting layouts, a full materials list, and the build sequence. If you already know how to cut and weld steel, simply follow the plans and pick projects that match your experience.",
  },
  {
    question: 'Do the costs and selling prices work for South Africa?',
    answer:
      "Yes — the suggested selling prices and profit estimates serve as a practical benchmark. Using the included industrial furniture pricing guide and spreadsheet, you simply plug in local Rand steel prices and labour rates for your area to quote with confidence.",
  },
  {
    question: "I didn't receive the access email. What should I do?",
    answer:
      "Check your inbox, spam, and promotions folders. If the email hasn't arrived within 10 minutes after payment confirmation, contact our support team and we'll verify your order and send your access straight away.",
  },
  {
    question: 'Is it a once-off payment or a monthly subscription?',
    answer:
      'It is a once-off payment of R97. You pay once and get lifetime access to all plans and included bonuses. No monthly fees and no recurring charges.',
  },
];

function SectionTitle({ children }: { children: string }) {
  return <h2 className="section-title">{children}</h2>;
}

export default function App() {
  const handleCheckoutClick = () => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        value: ESSENTIAL_PLAN.priceZar,
        currency: 'ZAR',
      });
    }
  };

  return (
    <main className="pack-page">
      <header className="pack-header">
        <div className="header-inner">
          <a href="#top" className="brand">
            <Wrench aria-hidden="true" />
            <span>TREASURE PACK</span>
          </a>
          <a className="header-buy" href="#pricing">
            <ShoppingCart aria-hidden="true" />
            <span>Buy now</span>
          </a>
        </div>
      </header>

      <section className="hero-section" id="top">
        <h1>
          WELDERS&apos; TREASURE
          <br />
          PACK
        </h1>
        <p className="hero-lead">
          Over 4,000 metalwork plans ready to <strong>copy, build and sell</strong>
        </p>
        <img
          className="hero-image"
          src={ASSETS.hero}
          alt="Welders' Treasure Pack — Over 4,000 ready-to-build metalwork plans"
          referrerPolicy="no-referrer"
        />
        <p className="hero-copy">
          Tested, practical plans complete with exact measurements, full material lists,
          build costs, and estimated profits. Everything ready to fabricate and sell.
        </p>
        <a className="buy-button" href="#pricing">
          GET THE PACK NOW
        </a>
      </section>

      <section className="section section-alt">
        <SectionTitle>DOES THIS SOUND LIKE YOU?</SectionTitle>
        <p className="section-lead bright">You have the skills, you just need the right plans.</p>
        <div className="problem-grid">
          {PROBLEMS.map(({ Icon, title, description }) => (
            <article className="problem-card" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle>WHAT IS THE PACK?</SectionTitle>
        <p className="section-copy">
          It&apos;s a complete digital library of over 4,000 ready-to-use welding and
          metalwork plans, neatly organised by category with measurements, materials,
          build costs, and suggested selling prices.
        </p>
        <p className="bold-copy">
          No need to study endless theory. Just follow the plan, build it, and sell it.
        </p>
        <img
          className="content-image"
          src={ASSETS.library}
          alt="Categories, blueprints and instant digital access for your workshop"
          referrerPolicy="no-referrer"
        />
      </section>

      <section className="section section-alt">
        <SectionTitle>CHECK OUT SOME OF THE DESIGNS:</SectionTitle>
        <p className="section-lead">Over 4,000 plans across multiple categories!</p>
        <div className="models-stack">
          <img
            src={ASSETS.models}
            alt="Overview of technical metalwork designs and CAD blueprints"
            referrerPolicy="no-referrer"
          />
          {ASSETS.modelGuides.map((item) => (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </section>

      <section className="section testimonials">
        <SectionTitle>WHAT BUYERS ARE SAYING:</SectionTitle>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((conversation) => (
            <WhatsAppTestimonial key={conversation.id} conversation={conversation} />
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <SectionTitle>WHAT YOU GET:</SectionTitle>
        <p className="section-lead">
          Every plan includes everything you need to fabricate and sell
        </p>
        <div className="includes-grid">
          {INCLUDES.map(({ Icon, label }) => (
            <div className="include-item" key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bonus-section">
        <div className="bonus-box">
          <h2>
            <Gift
              aria-hidden="true"
              className="inline-block mr-2 -mt-1 h-7 w-7 align-middle"
            />
            4 BONUSES INCLUDED
          </h2>
          {BONUSES.map(({ Icon, title, description }) => (
            <article className="bonus-card" key={title}>
              <span className="bonus-icon">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wall-section">
        <p className="wall-kicker">FROM THE GUIDE TO THE WORKSHOP</p>
        <h2>The Welders&apos; Wall.</h2>
        <p className="wall-lead">
          Photos sent in by customers across South Africa building straight from the plans.
        </p>
        <div className="wall-grid">
          {ASSETS.wall.map((photo) => (
            <figure className="wall-photo" key={photo.src}>
              <img
                src={photo.src}
                alt={`${photo.title}: ${photo.caption}`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <figcaption>
                <strong>{photo.title}</strong>
                <span>{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
          <a className="your-work" href="#pricing">
            <span>
              <strong>Your work here</strong>
              <small>next weekend?</small>
              <em>GET THE PLANS →</em>
            </span>
          </a>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <SectionTitle>GRAB YOUR PACK NOW!</SectionTitle>
        <p className="section-lead">Once-off payment · Instant access</p>
        <article className="pricing-card">
          <div className="pricing-line" />
          <h3>{ESSENTIAL_PLAN.name}</h3>
          <p className="old-price">
            <s>R{ESSENTIAL_PLAN.previousPriceZar}</s>
          </p>
          <p className="price">R{ESSENTIAL_PLAN.priceZar}</p>
          <ul>
            {ESSENTIAL_PLAN.benefits.map((benefit) => (
              <li key={benefit}>
                <Check aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-button buy-button-full"
            onClick={handleCheckoutClick}
          >
            BUY NOW — R{ESSENTIAL_PLAN.priceZar}
          </a>
          <p className="access-note">Instant digital access via WhatsApp or email</p>
        </article>
      </section>

      <section className="section guarantee">
        <ShieldCheck aria-hidden="true" />
        <SectionTitle>30-DAY GUARANTEE</SectionTitle>
        <p className="section-copy">
          If within the first 30 days you feel the Welders&apos; Treasure Pack isn&apos;t
          right for you, simply request a refund directly on the platform and we&apos;ll
          return 100% of your money. No questions asked, no hassle. We take all the risk.
        </p>
      </section>

      <section className="section section-alt faq-section">
        <SectionTitle>FREQUENTLY ASKED QUESTIONS</SectionTitle>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="pack-footer">
        <p>© {new Date().getFullYear()} Welders&apos; Treasure Pack · Digital Workshop Library</p>
      </footer>
    </main>
  );
}
