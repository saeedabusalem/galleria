import { useEffect, useState } from 'react';

type Slide = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  oldPrice?: string;
  image: string;
  cta: string;
  link: string;
};

export default function HeroSlider({ slides, dir='rtl' }: { slides: Slide[]; dir?: 'rtl'|'ltr' }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(s => (s + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, [slides.length]);

  const s = slides[i];
  return (
    <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden border">
      <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/40" />
      <div className={"absolute inset-0 flex items-center " + (dir==='rtl' ? 'justify-start' : 'justify-end')}>
        <div className="m-6 md:m-10 max-w-lg text-white">
          <div className="inline-block px-3 py-1 rounded-full bg-red-500 text-sm mb-3">عرض خاص</div>
          <h2 className="text-2xl md:text-4xl font-extrabold leading-tight">{s.title}</h2>
          <p className="mt-1 text-white/90">{s.subtitle}</p>
          <div className="mt-3 flex items-center gap-3">
            {s.oldPrice && <span className="text-white/70 line-through">{s.oldPrice}</span>}
            <span className="text-2xl md:text-3xl font-extrabold text-emerald-300">{s.price}</span>
          </div>
          <a href={s.link} target="_blank" className="mt-4 inline-block px-5 py-2 rounded-xl bg-brand text-white hover:bg-brand-dark transition">
            {s.cta}
          </a>
        </div>
      </div>
    </div>
  )
}
