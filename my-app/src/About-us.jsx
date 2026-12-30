import { useState } from "react";

// img: unga own photo path (company name illathadhu) kudutha illustration badhila adhu varum.
const models = [
  { litres: 100, family: "2 to 3 people", roof: "about 3 sq m", tubes: 10, img: "",
    text: "The entry size, made for couples and small families with one bathroom. It comfortably covers morning baths, with a little left for washing vessels. It takes the least terrace space and costs the least to install. If your family is likely to grow soon, look at the next size up." },
  { litres: 120, family: "3 to 4 people", roof: "about 3.5 sq m", tubes: 12, img: "",
    text: "A step up for families who find 100 litres just short. The extra reserve helps when people bathe one after another on busy school and office mornings, or when a guest stays over. It still fits easily on a small terrace." },
  { litres: 150, family: "4 to 5 people", roof: "about 4.5 sq m", tubes: 15, img: "",
    text: "A popular choice for mid-size homes with two bathrooms. It can serve morning baths and still keep some water warm for the evening. Plan the pipe layout so both bathrooms get short, insulated runs." },
  { litres: 200, family: "5 to 7 people", roof: "about 6 sq m", tubes: 20, img: "",
    text: "Built for joint families and larger houses. It supports several bathrooms and heavier use such as washing clothes in warm water. The filled tank is heavy, so have the roof checked before installation." },
  { litres: 250, family: "6 to 8 people", roof: "about 7 sq m", tubes: 24, img: "",
    text: "Suited to big households and independent houses with three bathrooms. It gives a generous reserve for back to back use. A pressure pump may be needed if you use showers on the top floor." },
  { litres: 300, family: "8 to 10 people", roof: "about 8 sq m", tubes: 30, img: "",
    text: "The largest size here, for very large families, small guest houses and hostels with light use. It needs a wide shadow-free terrace and a strong support structure. For higher demand, two systems or a custom design may work better." },
];

function Heater({ litres, tubes, img }) {
  const alt = `${litres} litre solar water heater`;
  if (img) return <img src={img} alt={alt} className="h-48 w-full object-cover" />;
  const half = 40 + litres / 6;
  return (
    <svg viewBox="0 0 240 170" className="h-auto w-full" role="img" aria-label={alt}>
      <rect width="240" height="170" fill="#ffffff" />
      <path d={`M${124 - half} 60 L${108 - half} 150 M${116 + half} 60 L${132 + half} 150`} stroke="#475569" strokeWidth="4" />
      {Array.from({ length: tubes }, (_, i) => {
        const x = 120 - half + (2 * half * (i + 0.5)) / tubes;
        return <line key={i} x1={x} y1="62" x2={x} y2="138" stroke="#1e293b" strokeWidth={(1.4 * half) / tubes} strokeLinecap="round" />;
      })}
      <rect x={116 - half} y="40" width={2 * half + 8} height="28" rx="14" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
    </svg>
  );
}

const points = [
  ["How it works", "The collector on your roof absorbs sunlight and warms the water. Warm water is lighter, so it rises into the insulated tank while cooler water flows down to be heated."],
  ["Tube or flat plate", "Evacuated tubes (ETC) cost less and heat well. Flat plate collectors (FPC) are sturdier and usually cope better with hard water."],
  ["Savings", "It uses sunlight in place of an electric geyser, so your power bill drops. Actual savings depend on your usage and local weather."],
  ["Care", "Clean the collector every few weeks and get the system descaled about once a year, more often with hard water."],
  ["Cloudy days", "An optional electric backup heater keeps hot water available during long rainy spells."],
  ["Installation", "Choose a shadow-free spot, usually with the collector facing south. Check that the roof can carry the filled tank, keep the cold water tank higher for non-pressurised models, and insulate the hot water pipes."],
  ["Subsidy", "We are not aware of a current government subsidy for home solar water heaters. PM Surya Ghar is for solar power panels, not water heaters. Please confirm with your state energy agency before buying."],
  ["Before you buy", "Ask about BIS certification, tank material, warranty period, water hardness and after-sales service."],
];

export default function SolarAboutUs() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-sky-50 text-slate-800">
      <header className="bg-blue-900 px-5 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold sm:text-5xl">Hot water from the sun on your roof</h1>
          <p className="mt-4 max-w-xl text-blue-100">
            Solar water heaters in 100 to 300 litre sizes for homes of every size.
          </p>
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="about"
            className="mt-6 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-white"
          >
            {open ? "Close About Us" : "About Us"}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10">
        {open && (
          <section id="about" className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900">About us</h2>
            <p className="mt-3 max-w-2xl leading-relaxed">
              We help households switch to solar water heating. Our aim is simple: pick the right
              size for your family, install it safely and keep it working for years. A well
              maintained system can last 15 years or more.
            </p>
            <dl className="mt-6 divide-y divide-sky-200">
              {points.map(([term, detail]) => (
                <div key={term} className="py-4 sm:flex sm:gap-6">
                  <dt className="font-semibold sm:w-44">{term}</dt>
                  <dd className="max-w-xl sm:flex-1">{detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section>
          <h2 className="text-2xl font-bold text-blue-900">Six tank sizes</h2>
          <p className="mt-2 max-w-2xl">
            Size the system by how many people bathe with hot water each day. The figures below are a general guide.
          </p>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {models.map((m) => (
              <article key={m.litres} className="overflow-hidden rounded-xl bg-white">
                <Heater {...m} />
                <div className="p-5">
                  <h3 className="text-xl font-bold">{m.litres} litres for {m.family}</h3>
                  <p className="mt-2 leading-relaxed">{m.text}</p>
                  <p className="mt-2 text-slate-600">Shadow-free roof space: {m.roof}.</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
