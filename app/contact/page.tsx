import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { contactEmail, contactPhone, contactWhatsapp } from "@/lib/data";
import Tr from "@/components/Tr";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Contact Us | TechLinks",
  "Questions, partnerships or want to list your services? Get in touch with the TechLinks team.",
);

const whatsapp = `https://wa.me/${contactWhatsapp.number}`;

const channels = [
  { icon: "phone", title: "Call us", titleSi: "අපට අමතන්න", body: "Speak to our team directly.", bodySi: "අපගේ කණ්ඩායම සමඟ කෙලින්ම කතා කරන්න.", label: contactPhone.display, labelSi: contactPhone.display, href: contactPhone.href },
  { icon: "phone", title: "WhatsApp", titleSi: "WhatsApp", body: "Message us any time and we will reply.", bodySi: "ඕනෑම වේලාවක පණිවිඩයක් එවන්න, අපි පිළිතුරු දෙන්නෙමු.", label: "Chat on WhatsApp", labelSi: "WhatsApp හරහා කතා කරන්න", href: whatsapp },
  { icon: "mail", title: "Email us", titleSi: "අපට ඊමේල් කරන්න", body: "Write to us and we will reply by email.", bodySi: "අපට ලියන්න, අපි ඊමේල් මගින් පිළිතුරු දෙන්නෙමු.", label: contactEmail.display, labelSi: contactEmail.display, href: contactEmail.href },
  { icon: "user", title: "Join as a technician", titleSi: "ශිල්පියෙකු ලෙස සම්බන්ධ වන්න", body: "List your services and get hired.", bodySi: "ඔබේ සේවා ලැයිස්තුගත කර රැකියා ලබාගන්න.", label: "Send an enquiry", labelSi: "විමසුමක් යවන්න", href: "#enquiry" },
] as const;

const faqs = [
  { q: "How do I hire a technician?", a: "Browse or search the technician directory, pick someone who fits, then call or WhatsApp them to agree on a time.", qSi: "මම ශිල්පියෙකු කුලියට ගන්නේ කෙසේද?", aSi: "ශිල්පී නාමාවලිය බලා හෝ සොයා, ඔබට ගැලපෙන කෙනෙකු තෝරා, වේලාවක් එකඟ වීමට ඔවුන්ට අමතන්න හෝ WhatsApp කරන්න." },
  { q: "How do I list my services?", a: "Choose “Join as a technician” in the form and tell us your trade and city. We will follow up with the next steps.", qSi: "මගේ සේවා ලැයිස්තුගත කරන්නේ කෙසේද?", aSi: "පෝරමයේ “ශිල්පියෙකු ලෙස සම්බන්ධ වන්න” තෝරා ඔබේ වෘත්තිය සහ නගරය අපට කියන්න. අපි ඉදිරි පියවර සමඟ ඔබව සම්බන්ධ කරගන්නෙමු." },
  { q: "Are technicians verified?", a: "TechLinks focuses on verified professionals so you can hire with confidence.", qSi: "ශිල්පීන් සත්‍යාපිතද?", aSi: "ඔබට විශ්වාසයෙන් කුලියට ගත හැකි වන පරිදි TechLinks සත්‍යාපිත වෘත්තිකයන් කෙරෙහි අවධානය යොමු කරයි." },
  { q: "What kinds of technicians can I find?", a: "Electricians, plumbers, AC and cooling specialists, solar installers, CCTV and security experts, and appliance repair technicians.", qSi: "මට සොයාගත හැක්කේ කුමන ආකාරයේ ශිල්පීන්ද?", aSi: "විදුලි කාර්මිකයන්, ජල නළ කාර්මිකයන්, AC සහ සිසිලන විශේෂඥයන්, සූර්ය බලශක්ති ස්ථාපකයන්, CCTV සහ ආරක්ෂණ විශේෂඥයන් සහ උපකරණ අලුත්වැඩියා ශිල්පීන්." },
  { q: "Which areas do you cover?", a: "TechLinks lists technicians across Sri Lanka. Use the city filter on the technicians page to find someone near you.", qSi: "ඔබ ආවරණය කරන ප්‍රදේශ මොනවාද?", aSi: "TechLinks ශ්‍රී ලංකාව පුරා ශිල්පීන් ලැයිස්තුගත කරයි. ඔබ අසල කෙනෙකු සොයාගැනීමට ශිල්පී පිටුවේ නගර පෙරහන භාවිතා කරන්න." },
  { q: "How can I contact a technician?", a: "Each technician’s card shows their contact details. Call or WhatsApp them directly to discuss the job and agree a time and price.", qSi: "මට ශිල්පියෙකු අමතන්නේ කෙසේද?", aSi: "සෑම ශිල්පියෙකුගේම කාඩ්පතේ ඔවුන්ගේ සම්බන්ධතා විස්තර ඇත. වැඩය ගැන සාකච්ඡා කර වේලාව සහ මිල එකඟ වීමට ඔවුන්ට කෙලින්ම අමතන්න හෝ WhatsApp කරන්න." },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-dark to-[#061a4a]">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <Image src="/contact-banner.png" alt="" fill priority sizes="100vw" className="scale-110 object-cover object-center blur-[3px]" />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/90 via-brand/80 to-brand-dark/90" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-light/30 blur-3xl" />
        </div>
        <Reveal className="mx-auto max-w-7xl px-5 py-14 text-center sm:px-8 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-light ring-1 ring-white/15">
            <span className="h-2 w-2 rounded-full bg-gold" /> <Tr en="Contact" si="සම්බන්ධ වන්න" />
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            <Tr en="Let’s" si="අපි" /> <span className="text-gold"><Tr en="Talk" si="කතා කරමු" /></span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-medium text-white"><Tr en="Questions, partnerships or want to list your services? Reach out and we will get back to you." si="ප්‍රශ්න, හවුල්කාරිත්ව හෝ ඔබේ සේවා ලැයිස්තුගත කිරීමට අවශ්‍යද? අප හා සම්බන්ධ වන්න, අපි ඔබව සම්බන්ධ කරගන්නෙමු." /></p>
        </Reveal>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:py-20">
          <div className="flex flex-col gap-4">
            {channels.map((c, i) => (
              <Reveal key={c.title} delay={i * 100} className="flex-1">
              <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand transition group-hover:bg-gold group-hover:text-brand-dark">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-extrabold text-brand-dark"><Tr en={c.title} si={c.titleSi} /></span>
                  <span className="block text-sm text-slate-600"><Tr en={c.body} si={c.bodySi} /></span>
                  <span className="mt-1.5 block text-sm font-bold text-brand-light"><Tr en={c.label} si={c.labelSi} /> <span aria-hidden="true">→</span></span>
                </span>
              </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150} className="h-full">
          <div id="enquiry" className="h-full scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-brand/5 sm:p-10">
            <h2 className="text-2xl font-extrabold text-brand-dark"><Tr en="Send us a message" si="අපට පණිවිඩයක් එවන්න" /></h2>
            <p className="mb-8 mt-1 text-sm text-slate-600"><Tr en="Fill in the form and we will reply as soon as we can." si="පෝරමය පුරවන්න, අපට හැකි ඉක්මනින් පිළිතුරු දෙන්නෙමු." /></p>
            <ContactForm />
          </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-white to-blue-50/60">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand">
              <span className="h-2 w-2 rounded-full bg-gold" /> <Tr en="FAQ" si="නිතර අසන" />
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-5xl">
              <Tr en="Common" si="නිතර අසන" /> <span className="bg-gradient-to-r from-brand-light to-brand bg-clip-text text-transparent"><Tr en="Questions" si="ප්‍රශ්න" /></span>
            </h2>
            <div className="mx-auto mt-4 flex items-center justify-center gap-2" aria-hidden="true">
              <span className="h-1 w-12 rounded-full bg-gold" />
              <span className="h-1 w-3 rounded-full bg-gold/50" />
              <span className="h-1 w-1.5 rounded-full bg-gold/30" />
            </div>
            <p className="mt-5 text-lg text-slate-600"><Tr en="Quick answers about hiring and joining TechLinks." si="TechLinks හරහා ශිල්පියෙකු කුලියට ගැනීම සහ එක්වීම පිළිබඳ ඉක්මන් පිළිතුරු." /></p>
          </Reveal>

          <div className="mt-10 grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
            {[faqs.slice(0, 3), faqs.slice(3)].map((col, c) => (
              <div key={c} className="space-y-4">
                {col.map((f, i) => {
                  const n = c * 3 + i;
                  return (
              <Reveal key={f.q} delay={(i % 3) * 100}>
              <details name="faq" open={n === 0} className="group overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-sm transition duration-300 hover:border-brand/40 open:border-gold open:shadow-lg open:shadow-blue-900/10">
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 font-bold text-brand-dark marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-light to-brand text-sm font-extrabold text-white shadow-md shadow-brand/30 transition group-open:from-gold-light group-open:to-gold group-open:text-brand-dark">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-base sm:text-lg"><Tr en={f.q} si={f.qSi} /></span>
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xl leading-none text-brand transition duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-brand-dark">+</span>
                </summary>
                <p className="border-t border-slate-100 px-5 pb-5 pt-4 sm:pl-[4.5rem] text-sm leading-relaxed text-slate-600 sm:text-base"><Tr en={f.a} si={f.aSi} /></p>
              </details>
              </Reveal>
                  );
                })}
              </div>
            ))}
          </div>

          <Reveal delay={150}>
          <div className="relative isolate mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark to-[#061a4a] px-6 py-8 text-center shadow-2xl shadow-blue-900/20 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-10 sm:text-left">
            <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-gold/25 blur-3xl" />
            <div>
              <p className="text-xl font-extrabold text-white sm:text-2xl"><Tr en="Looking for a pro right now?" si="දැන්ම වෘත්තිකයෙකු සොයනවාද?" /></p>
              <p className="mt-1 text-sm text-blue-100/80"><Tr en="Compare verified, rated technicians near you." si="ඔබ අසල සත්‍යාපිත, ශ්‍රේණිගත ශිල්පීන් සසඳන්න." /></p>
            </div>
            <Link href="/technicians" className="mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 font-bold text-brand-dark shadow-lg shadow-gold/30 transition hover:bg-gold-light sm:mt-0">
              <Tr en="Find a technician" si="ශිල්පියෙකු සොයන්න" /> <span aria-hidden="true">→</span>
            </Link>
          </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
