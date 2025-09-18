import Head from 'next/head'
import { useEffect, useState } from 'react'
import HeroSlider from '../components/HeroSlider'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../data/products'

export default function Home() {
  const dir: 'rtl'|'ltr' = 'rtl'
  const WA = '00972598028903' // as provided
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('الكل')

  const slides = [
    {
      id: 's1',
      title: 'إبريق شاي أصفر',
      subtitle: 'عرض خاص لفترة محدودة',
      price: '60 ₪',
      oldPrice: '80 ₪',
      image: '/images/ibrik-yellow.jpg',
      cta: 'اطلب الآن',
      link: `https://api.whatsapp.com/send?phone=${WA}&text=${encodeURIComponent('أريد عرض الإبريق الأصفر 60₪')}`
    },
    {
      id: 's2',
      title: 'سلة نفايات بيج',
      subtitle: 'خصم كبير على السلة العملية',
      price: '320 ₪',
      oldPrice: '400 ₪',
      image: '/images/trash-bin.jpg',
      cta: 'اطلب الآن',
      link: `https://api.whatsapp.com/send?phone=${WA}&text=${encodeURIComponent('أريد عرض سلة النفايات 320₪')}`
    }
  ]

  const cats = ['الكل', ...Array.from(new Set(PRODUCTS.map(p=>p.category)))]
  const filtered = PRODUCTS.filter(p => {
    const inCat = category === 'الكل' || p.category === category
    const q = query.trim().toLowerCase()
    const inQuery = !q || (p.titleAr + ' ' + p.titleEn + ' ' + p.tags.join(' ')).toLowerCase().includes(q)
    return inCat && inQuery
  })

  return (
    <div dir={dir} className="min-h-screen bg-white text-slate-900">
      <Head>
        <title>Galleria Gifts</title>
        <meta name="description" content="تحف وهدايا – تجربة شراء أبسط وأسرع" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/logo.png" />
      </Head>

      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" className="h-8 w-auto" alt="Galleria Logo" />
            <span className="font-bold text-lg">Galleria</span>
          </div>
          <div className="flex items-center gap-2">
            <a className="text-sm px-3 py-1.5 rounded-lg border" href={`https://api.whatsapp.com/send?phone=${WA}`} target="_blank">تواصل واتساب</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <HeroSlider slides={slides} dir={dir} />

        <section className="mt-6 rounded-2xl border p-4">
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <h2 className="font-bold text-lg">الكتالوج</h2>
            <div className="flex gap-2">
              <input
                value={query}
                onChange={e=>setQuery(e.target.value)}
                placeholder="ابحث باسم المنتج أو الوسوم…"
                className="px-4 py-2 border rounded-xl w-72"
              />
              <select value={category} onChange={e=>setCategory(e.target.value)} className="px-3 py-2 border rounded-xl">
                {cats.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(p => <ProductCard key={p.id} p={p as any} waNumber={WA} />)}
          </div>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-slate-500">
  © {new Date().getFullYear()} Galleria Gifts <br/>
  برمجة وتصميم: سعيد أبو سالم
</footer>

    </div>
  )
}
