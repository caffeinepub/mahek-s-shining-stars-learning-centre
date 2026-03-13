import {
  Award,
  BookOpen,
  FileText,
  GraduationCap,
  MapPin,
  Palette,
  Phone,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { SiLinkedin, SiWhatsapp } from "react-icons/si";

const PHONE = "+91 8079030514";
const PHONE_LINK = "tel:+918079030514";
const WHATSAPP_LINK = "https://wa.me/918079030514";
const LINKEDIN_LINK = "https://www.linkedin.com/in/mahek-rathore-0b6748353";
const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.123456789!2d75.7354!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3b0e9b0a1c7%3A0x1e2a3b4c5d6e7f80!2sVaishali%20Nagar%2C%20Jaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1234567890";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

// Program card gradient configs
const programGradients = [
  {
    bg: "linear-gradient(135deg, #dbeeff 0%, #b8d8f8 50%, #a0ccf5 100%)",
    shadow: "0 8px 0 #7aafe0, 0 12px 24px rgba(100,160,220,0.25)",
    border: "1px solid #9dc8f0",
  },
  {
    bg: "linear-gradient(135deg, #d8f5e8 0%, #b2ead0 50%, #95e0bd 100%)",
    shadow: "0 8px 0 #6abf9a, 0 12px 24px rgba(100,200,160,0.25)",
    border: "1px solid #8dd5b4",
  },
  {
    bg: "linear-gradient(135deg, #fff3d8 0%, #fde4b0 50%, #fcd896 100%)",
    shadow: "0 8px 0 #e8b860, 0 12px 24px rgba(230,180,80,0.25)",
    border: "1px solid #f5ce80",
  },
  {
    bg: "linear-gradient(135deg, #f5d8ff 0%, #eab8f8 50%, #e0a0f5 100%)",
    shadow: "0 8px 0 #c070e0, 0 12px 24px rgba(180,100,220,0.25)",
    border: "1px solid #dca0f0",
  },
];

const programs = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    emoji: "📚",
    title: "Pre-Primary Learning Support",
    points: [
      "Alphabet, phonics, and numbers",
      "Early reading and writing skills",
      "Fun learning activities",
    ],
    id: "pre-primary",
  },
  {
    icon: <Users className="w-8 h-8" />,
    emoji: "👤",
    title: "Personal Attention",
    points: [
      "Small batch sizes",
      "Individual focus on every student",
      "Supportive learning environment",
    ],
    id: "personal",
  },
  {
    icon: <FileText className="w-8 h-8" />,
    emoji: "📝",
    title: "Homework & School Support",
    points: ["School Assignments", "Concept Clarification", "Exam Preparation"],
    id: "homework",
  },
  {
    icon: <Palette className="w-8 h-8" />,
    emoji: "🎨",
    title: "Activity-Based Learning",
    points: ["Interactive teaching", "Story-telling", "Confidence Building"],
    id: "activity",
  },
];

// Why Us gradient configs
const whyGradients = [
  "linear-gradient(135deg, #fde8f0 0%, #fcd0e4 100%)",
  "linear-gradient(135deg, #e8f0ff 0%, #ccdaf8 100%)",
  "linear-gradient(135deg, #e8fff0 0%, #c8f0dc 100%)",
  "linear-gradient(135deg, #fff8e0 0%, #fcedb0 100%)",
  "linear-gradient(135deg, #f0e8ff 0%, #ddc8f8 100%)",
];

const qualifications = [
  { id: "q1", text: "Diploma in Nursery Teacher Training" },
  { id: "q2", text: "M.A. in English" },
  { id: "q3", text: "M.B.A. in Human Resource" },
  { id: "q4", text: "Diploma in Mass Communication" },
  { id: "q5", text: "B.A. in Political Science" },
];

const whyUs = [
  { id: "w1", text: "Experienced early childhood educator" },
  { id: "w2", text: "Strong focus on foundational learning" },
  { id: "w3", text: "Warm, supportive, and nurturing environment" },
  { id: "w4", text: "Children learn with confidence and enthusiasm" },
  { id: "w5", text: "Personalized attention for every child" },
];

function Star3D({ id }: { id: string }) {
  const gradId = `starGrad-${id}`;
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="star bullet"
      role="img"
      className="shrink-0 mt-0.5"
    >
      <defs>
        <radialGradient id={gradId} cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="50%" stopColor="#FFB800" />
          <stop offset="100%" stopColor="#CC7A00" />
        </radialGradient>
      </defs>
      <path
        d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M12 4.5l2.2 4.75 5.3.77-3.83 3.73.9 5.25L12 16.38l-4.57 2.62.9-5.25L4.5 10.02l5.3-.77L12 4.5z"
        fill="#FFD700"
        opacity="0.45"
      />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-body">
      {/* ── Sticky Header ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-warm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/assets/uploads/star-logo-transparent.dim_200x200-1.png"
              alt="Shining Stars logo"
              className="w-10 h-10 object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-navy text-base sm:text-lg leading-tight">
                <span className="hidden sm:inline">
                  Mahek&apos;s Shining Stars
                </span>
                <span className="sm:hidden">Shining Stars</span>
              </span>
              <span
                className="text-xs font-semibold tracking-wide"
                style={{ color: "oklch(0.55 0.08 260)" }}
              >
                Learning Centre
              </span>
            </div>
          </div>
          {/* CTA buttons: stacked vertically on mobile, side-by-side on sm+ */}
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={PHONE_LINK}
              data-ocid="header.call_button"
              className="btn-flat-call flex items-center gap-1.5 text-white px-3 py-2 rounded-full text-xs sm:text-sm font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{PHONE}</span>
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="header.whatsapp_button"
              className="btn-flat-whatsapp flex items-center gap-1.5 text-white px-3 py-2 rounded-full text-xs sm:text-sm font-semibold"
            >
              <SiWhatsapp className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section data-ocid="hero.section">
        {/* Hero Image — full breadth on all screen sizes */}
        <div className="w-full">
          <img
            src="/assets/uploads/hero-1-1.jpg"
            alt="Mahek's Shining Stars Learning Centre"
            className="w-full h-auto block"
          />
        </div>

        {/* Hero Content — below the image */}
        <div
          className="w-full py-10 md:py-14"
          style={{
            background:
              "linear-gradient(135deg, #eef6ff 0%, #e4f0ff 40%, #ede8ff 70%, #f5f0ff 100%)",
            borderBottom: "1px solid #d0e4f8",
          }}
        >
          <motion.div
            className="max-w-3xl mx-auto px-6 text-center"
            initial="hidden"
            animate="show"
            variants={stagger}
          >
            {/* Location badge */}
            <motion.div variants={fadeUp} className="mb-5">
              <span
                className="inline-block text-sm font-semibold px-5 py-2 rounded-full"
                style={{
                  background: "white",
                  color: "#1a237e",
                  border: "1.5px solid #c0d8f8",
                  boxShadow: "0 2px 8px rgba(100,150,220,0.12)",
                }}
              >
                ✨ Pre-Primary &amp; Primary Tuition · Vaishali Nagar, Jaipur
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold text-3xl sm:text-5xl md:text-6xl leading-tight mb-5"
              style={{ color: "#1a237e" }}
            >
              Helping Little Minds
              <br />
              <span className="text-rainbow">Shine Bright</span>
              <span style={{ color: "#FFD700" }}> ✨</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              className="text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-bold"
              style={{ color: "#1a237e" }}
            >
              Personalized tuition classes where young children build strong
              foundations in learning through engaging teaching methods.
            </motion.p>
          </motion.div>
        </div>

        {/* Soft wave into next section */}
        <div
          aria-hidden="true"
          style={{
            lineHeight: 0,
            background:
              "linear-gradient(135deg, #eef6ff 0%, #e4f0ff 40%, #ede8ff 70%, #f5f0ff 100%)",
          }}
        >
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="presentation"
            style={{ display: "block", width: "100%" }}
          >
            <path
              d="M0 48L1440 48L1440 16C1200 48 960 0 720 16C480 32 240 8 0 24L0 48Z"
              fill="oklch(0.95 0.012 220)"
            />
          </svg>
        </div>
      </section>

      {/* ── About the Learning Centre ── */}
      <section data-ocid="about.section" className="bg-sky py-8 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.div variants={fadeUp} className="flex justify-center mb-3">
              <span className="text-4xl">🏫</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-3xl sm:text-4xl text-navy mb-6"
            >
              About the Learning Centre
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="rounded-3xl p-8 sm:p-10 shadow-card text-left space-y-4"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff 0%, #eef6ff 50%, #e4f0ff 100%)",
                boxShadow:
                  "0 8px 0 #ccdcf5, 0 12px 32px rgba(100,150,220,0.15)",
                border: "1px solid #d0e4f8",
              }}
            >
              <p className="text-foreground/80 text-lg leading-relaxed">
                Mahek&apos;s Shining Stars Learning Centre provides dedicated
                tuition classes for pre-primary and primary school students in a
                nurturing and supportive learning environment.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed">
                The centre focuses on building strong academic foundations,
                encouraging curiosity, and helping children develop confidence
                in their abilities.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed">
                Through interactive learning, creative teaching methods, and
                personalized attention, students receive the guidance they need
                to grow academically and personally.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed font-semibold text-navy">
                The aim is to make learning enjoyable, engaging, and meaningful
                for every child.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── About the Tutor ── */}
      <section data-ocid="tutor.section" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-4xl mb-3 block">👩‍🏫</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy">
                Meet Your Tutor – Mahek Rathore
              </h2>
              <p className="text-muted-foreground mt-2 text-lg font-semibold">
                Early Childhood Educator
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="grid md:grid-cols-2 gap-10 items-start"
            >
              {/* Photo column */}
              <div className="flex flex-col items-center md:items-start">
                {/* Circular photo with overlaid tags */}
                <div
                  className="relative self-center md:self-start"
                  style={{ width: "360px", height: "360px" }}
                >
                  {/* Glow ring */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, #c084fc40, #f472b640, #fbbf2440)",
                      transform: "scale(1.05)",
                    }}
                  />
                  <img
                    src="/assets/uploads/tutor-1.jpg"
                    alt="Mahek Rathore – Tutor"
                    className="relative rounded-full object-cover object-top shadow-lg"
                    style={{
                      width: "360px",
                      height: "360px",
                      border: "4px solid white",
                      boxShadow:
                        "0 8px 32px rgba(192,84,252,0.25), 0 2px 8px rgba(0,0,0,0.12)",
                    }}
                  />

                  {/* Expert Educator tag — centred at top edge of image, larger */}
                  <div
                    className="absolute left-1/2 z-10 flex items-center justify-center gap-1.5 px-5 py-2 rounded-full text-white text-sm font-bold shadow-md whitespace-nowrap"
                    style={{
                      top: 0,
                      transform: "translate(-50%, -50%)",
                      background:
                        "linear-gradient(135deg, #c084fc 0%, #e879f9 50%, #f472b6 100%)",
                      boxShadow: "0 4px 12px rgba(192,84,252,0.4)",
                    }}
                  >
                    🏆 Expert Educator
                  </div>

                  {/* Children's Favourite Teacher tag — small, lower-right */}
                  <div
                    className="absolute z-10 flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-white font-bold shadow-md whitespace-nowrap"
                    style={{
                      bottom: "8px",
                      right: "-8px",
                      background:
                        "linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #f97316 100%)",
                      boxShadow: "0 3px 8px rgba(249,115,22,0.4)",
                      fontSize: "0.7rem",
                    }}
                  >
                    ⭐ Children&apos;s Favourite Teacher
                  </div>
                </div>

                {/* Badges below photo — 15+ Years & LinkedIn */}
                <div
                  className="mt-4 flex flex-col gap-3 self-center md:self-start"
                  style={{ width: "360px" }}
                >
                  {/* 15+ Years badge */}
                  <div
                    className="flex items-center gap-2 rounded-xl px-4 py-3"
                    style={{
                      background:
                        "linear-gradient(135deg, #dbeeff 0%, #b8d8f8 100%)",
                      boxShadow: "0 2px 12px rgba(100,160,220,0.2)",
                      border: "1px solid #a8cef0",
                    }}
                  >
                    <Award className="w-5 h-5 text-navy shrink-0" />
                    <span className="text-navy font-bold text-sm whitespace-nowrap">
                      15+ Years of Teaching Experience
                    </span>
                  </div>

                  {/* LinkedIn button */}
                  <a
                    href={LINKEDIN_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="tutor.linkedin_button"
                    className="btn-flat-linkedin flex items-center justify-center gap-2 text-white font-bold px-5 py-3 rounded-xl"
                  >
                    <SiLinkedin className="w-4 h-4" />
                    View LinkedIn Profile
                  </a>
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-5">
                <p className="text-foreground/80 leading-relaxed">
                  Mahek Rathore is a passionate and experienced childhood
                  educator with more than 15 years of teaching experience as
                  both an independent tutor and a teacher in leading schools.
                  She has extensive expertise as an early childhood educator.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Known as a children&apos;s favourite teacher, Mahek is
                  appreciated for her patience, warmth, and ability to make
                  learning enjoyable and engaging for young students. Her
                  teaching style focuses on understanding each child&apos;s
                  learning pace and encouraging curiosity, confidence, and
                  creativity.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Along with teaching, Mahek is also a fine artist with a
                  passion for painting, and she enjoys incorporating creativity
                  and artistic expression into her teaching approach.
                </p>

                <div
                  className="rounded-2xl p-6 mt-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #e8f4ff 0%, #d5eaff 100%)",
                    boxShadow: "0 2px 16px rgba(100,150,220,0.15)",
                    border: "1px solid #b8d5f8",
                  }}
                >
                  <h3 className="font-display font-bold text-navy text-lg mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" /> Academic
                    Qualifications
                  </h3>
                  <ul className="space-y-2">
                    {qualifications.map((q) => (
                      <li
                        key={q.id}
                        className="flex items-start gap-2 text-foreground/80"
                      >
                        <span className="text-star-yellow mt-0.5">⭐</span>
                        <span>{q.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Our Learning Programs ── */}
      <section data-ocid="programs.section" className="bg-sky py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-4xl mb-3 block">🎓</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy">
                Our Learning Programs
              </h2>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid sm:grid-cols-2 gap-6"
            >
              {programs.map((p, i) => (
                <motion.div
                  key={p.id}
                  variants={fadeUp}
                  data-ocid={`programs.item.${i + 1}`}
                  className="rounded-3xl p-7 group"
                  style={{
                    background: programGradients[i].bg,
                    boxShadow: programGradients[i].shadow,
                    border: programGradients[i].border,
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                  whileHover={{ y: -4 }}
                >
                  <div className="text-3xl mb-3">{p.emoji}</div>
                  <h3 className="font-display font-bold text-xl text-navy mb-4">
                    {p.title}
                  </h3>
                  <ul className="space-y-2">
                    {p.points.map((pt, ptIdx) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-foreground/75"
                      >
                        <Star3D id={`${p.id}-${ptIdx}`} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section
        data-ocid="why.section"
        className="py-20"
        style={{
          background:
            "linear-gradient(135deg, #fff9e0 0%, #fff3c0 50%, #ffe8a0 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.div variants={fadeUp} className="text-4xl mb-3">
              ⭐
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-3xl sm:text-4xl text-navy mb-10"
            >
              Why Choose Us
            </motion.h2>
            <motion.ul variants={stagger} className="space-y-4">
              {whyUs.map((item, i) => (
                <motion.li
                  key={item.id}
                  variants={fadeUp}
                  data-ocid={`why.item.${i + 1}`}
                  className="flex items-center gap-4 backdrop-blur-sm rounded-2xl px-6 py-4 text-left"
                  style={{
                    background: whyGradients[i],
                    boxShadow:
                      "0 4px 0 rgba(0,0,0,0.06), 0 6px 16px rgba(0,0,0,0.06)",
                    border: "1px solid rgba(255,255,255,0.8)",
                  }}
                >
                  <Star className="w-6 h-6 text-star-yellow fill-current shrink-0" />
                  <span className="text-navy font-semibold text-lg">
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>

      {/* ── Visit Us ── */}
      <section data-ocid="location.section" className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.div variants={fadeUp} className="text-4xl mb-3">
              📍
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-3xl sm:text-4xl text-navy mb-4"
            >
              Visit Us
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-foreground/75 text-lg mb-3 max-w-2xl mx-auto"
            >
              Mahek&apos;s Shining Stars Learning Centre is conveniently located
              in Vaishali Nagar, Jaipur, making it easy for parents in the
              surrounding area to enroll their children.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-navy font-semibold mb-8 flex items-center justify-center gap-2"
            >
              <MapPin className="w-5 h-5" /> Vaishali Nagar, Jaipur, Rajasthan,
              India
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="rounded-3xl overflow-hidden shadow-card"
            >
              <iframe
                data-ocid="location.map_marker"
                src={MAPS_EMBED}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vaishali Nagar, Jaipur"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact / Enroll ── */}
      <section
        data-ocid="contact.section"
        className="py-24 text-center"
        style={{
          background:
            "linear-gradient(135deg, #cce8ff 0%, #dff0ff 40%, #eef8ff 70%, #fde8ff 100%)",
        }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-5xl mb-4">
              🌟
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-3xl sm:text-4xl text-navy mb-3"
            >
              Enroll Your Child Today
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-foreground/70 text-xl mb-10"
            >
              Give your child a strong academic start with caring guidance.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a
                href={PHONE_LINK}
                data-ocid="contact.call_button"
                className="btn-flat-call flex items-center justify-center gap-3 text-white font-bold px-8 py-5 rounded-2xl text-lg min-w-[260px]"
              >
                <Phone className="w-6 h-6 shrink-0" />
                <span className="whitespace-nowrap">Call: {PHONE}</span>
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp_button"
                className="btn-flat-whatsapp flex items-center justify-center gap-3 text-white font-bold px-8 py-5 rounded-2xl text-lg min-w-[260px]"
              >
                <SiWhatsapp className="w-6 h-6" />
                <span>WhatsApp Now</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer data-ocid="footer.section" className="bg-navy text-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-8">
            <img
              src="/assets/uploads/star-logo-transparent.dim_200x200-1.png"
              alt="Shining Stars logo"
              className="w-12 h-12 object-contain mx-auto mb-2 opacity-90"
            />
            <h3 className="font-display font-bold text-xl mb-1">
              Mahek&apos;s Shining Stars Learning Centre
            </h3>
            <p className="text-white/70">Tutor: Mahek Rathore</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-8 text-white/80">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-star-yellow" />
              Vaishali Nagar, Jaipur, Rajasthan, India
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href={PHONE_LINK}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-5 py-2.5 rounded-full text-sm font-medium"
            >
              <Phone className="w-4 h-4" /> {PHONE}
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-whatsapp hover:opacity-90 transition-opacity px-5 py-2.5 rounded-full text-sm font-medium"
            >
              <SiWhatsapp className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href={LINKEDIN_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#0A66C2] hover:opacity-90 transition-opacity px-5 py-2.5 rounded-full text-sm font-medium"
            >
              <SiLinkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>

          <div className="border-t border-white/10 pt-6 text-center space-y-1">
            <p className="text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Mahek&apos;s Shining Stars
              Learning Centre. All rights reserved.
            </p>
            <p className="text-white/40 text-xs">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white/60 transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp (mobile) ── */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 btn-flat-whatsapp text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform sm:hidden"
        aria-label="WhatsApp"
      >
        <SiWhatsapp className="w-7 h-7" />
      </a>
    </div>
  );
}
