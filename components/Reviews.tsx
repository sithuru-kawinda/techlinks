"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Tr from "@/components/Tr";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";

type Review = {
  name: string;
  nameSi: string;
  city: string;
  citySi: string;
  rating: number;
  text: string;
  textSi: string;
  /** Path under /public, e.g. "/reviews/nimali.jpg". Falls back to initials when unset. */
  photo?: string;
};

const reviews: Review[] = [
  {
    name: "Nimali Perera",
    nameSi: "නිමාලි පෙරේරා",
    city: "Colombo",
    citySi: "කොළඹ",
    rating: 5,
    photo: "/reviews/nimali.png",
    text: "Our power kept tripping at night. The electrician arrived within the hour, found the faulty breaker and fixed it properly. Very polite and honest about the price.",
    textSi: "රාත්‍රියට අපේ විදුලිය නිතර විසන්ධි වුණා. පැයක් ඇතුළත කාර්මිකයා පැමිණ දෝෂ සහිත බ්‍රේකරය සොයාගෙන හොඳින් අලුත්වැඩියා කළා. ඉතා ආචාරශීලී සහ මිල ගැන අවංකයි.",
  },
  {
    name: "Kasun Fernando",
    nameSi: "කසුන් ප්‍රනාන්දු",
    city: "Negombo",
    citySi: "මීගමුව",
    rating: 5,
    photo: "/reviews/kasun.png",
    text: "Found a great AC technician through TechLinks. He serviced both our units and the cooling is like new. Booking was quick and easy.",
    textSi: "TechLinks හරහා විශිෂ්ට AC ශිල්පියෙකු හමු වුණා. යන්ත්‍ර දෙකම සර්විස් කළා, සිසිලනය අලුත් වගේ. වෙන්කිරීම ඉක්මන් සහ පහසුයි.",
  },
  {
    name: "Sanduni Wickramasinghe",
    nameSi: "සඳුනි වික්‍රමසිංහ",
    city: "Kandy",
    citySi: "මහනුවර",
    rating: 4,
    photo: "/reviews/sanduni.png",
    text: "A leaking pipe in the kitchen was sorted the same day. Clean work, and he tidied up afterwards. I will definitely call again.",
    textSi: "මුළුතැන්ගෙයි කාන්දු වන නළය එදිනම හදා දුන්නා. පිරිසිදු වැඩක්, අවසානයේ ඉඩත් පිරිසිදු කළා. නැවත අනිවාර්යයෙන්ම අමතනවා.",
  },
  {
    name: "Ruwan Jayasuriya",
    nameSi: "රුවන් ජයසූරිය",
    city: "Galle",
    citySi: "ගාල්ල",
    rating: 5,
    photo: "/reviews/ruwan.png",
    text: "We had solar panels installed at home and the team was professional from start to finish. Our electricity bill has already dropped a lot.",
    textSi: "නිවසේ සූර්ය පැනල සවි කළා, මුල සිට අගටම කණ්ඩායම වෘත්තීයමය වුණා. විදුලි බිල දැනටමත් ගොඩක් අඩු වුණා.",
  },
  {
    name: "Dilani Rajapaksha",
    nameSi: "දිලානි රාජපක්ෂ",
    city: "Kurunegala",
    citySi: "කුරුණෑගල",
    rating: 5,
    photo: "/reviews/dilani.png",
    text: "I could compare ratings and pick someone nearby in minutes. The wiring work in our new house was neat and finished on time.",
    textSi: "ශ්‍රේණිගත කිරීම් සසඳා අසල සිටින කෙනෙකු විනාඩි කිහිපයකින් තෝරාගත හැකි වුණා. අලුත් නිවසේ වයරින් වැඩ පිළිවෙළට, නියමිත වේලාවට අවසන් කළා.",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-gold" role="img" aria-label={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" className={`h-5 w-5 ${i <= n ? "" : "opacity-25"}`} />
      ))}
    </div>
  );
}

function Avatar({ r }: { r: Review }) {
  if (r.photo) {
    return (
      <Image
        src={r.photo}
        alt={r.name}
        width={56}
        height={56}
        className="h-14 w-14 rounded-full object-cover ring-2 ring-gold"
      />
    );
  }
  const initials = r.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-light to-brand text-lg font-bold text-white ring-2 ring-gold">
      {initials}
    </span>
  );
}

export default function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // advance one review every 4 seconds; restarts whenever the active card changes
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % reviews.length), 4000);
    return () => clearTimeout(id);
  }, [active, paused]);

  // three consecutive reviews starting at the active one (wrapping around)
  const visible = [0, 1, 2].map((o) => reviews[(active + o) % reviews.length]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 to-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand">
            <span className="h-2 w-2 rounded-full bg-gold" /> <Tr en="Reviews" si="සමාලෝචන" />
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-5xl">
            <Tr en="What Our" si="අපේ" /> <span className="bg-gradient-to-r from-brand-light to-brand bg-clip-text text-transparent"><Tr en="Customers Say" si="පාරිභෝගිකයන් කියන දේ" /></span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-1 w-12 rounded-full bg-gold" />
            <span className="h-1 w-3 rounded-full bg-gold/50" />
            <span className="h-1 w-1.5 rounded-full bg-gold/30" />
          </div>
        </Reveal>

        <div
          className="mt-12 grid gap-6 overflow-hidden px-1 py-2 md:grid-cols-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {visible.map((r, i) => (
            <figure
              key={r.name}
              className={`${i === 0 ? "" : "hidden md:flex"} ${i === visible.length - 1 ? "review-in" : ""} flex min-h-72 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-blue-900/10`}
            >
              <Stars n={r.rating} />
              <blockquote className="mt-4 flex-1 text-slate-700">
                &ldquo;<Tr en={r.text} si={r.textSi} />&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <Avatar r={r} />
                <div>
                  <div className="font-bold text-brand-dark"><Tr en={r.name} si={r.nameSi} /></div>
                  <div className="text-sm text-slate-500"><Tr en={r.city} si={r.citySi} />, Sri Lanka</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((rv, i) => (
            <button
              key={rv.name}
              type="button"
              aria-label={`Show review ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-gold" : "w-2.5 bg-slate-300 hover:bg-slate-400"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
