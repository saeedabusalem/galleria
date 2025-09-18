type Product = {
  id: string;
  sku: string;
  titleAr: string;
  titleEn: string;
  price: number;
  oldPrice?: number;
  image: string;
  tags: string[];
  category: string;
};

export default function ProductCard({ p, waNumber }: { p: Product; waNumber: string }) {
  const price = p.price.toLocaleString('ar-EG');
  const oldp = p.oldPrice ? p.oldPrice.toLocaleString('ar-EG') : undefined;
  const text = encodeURIComponent(`مرحباً، أريد طلب المنتج: ${p.titleAr} (SKU: ${p.sku}) بسعر ${p.price} ₪\nاسمي: ____\nمنطقتي: ____\nملاحظات: ____`);
  const link = `https://api.whatsapp.com/send?phone=${waNumber}&text=${text}`;

  return (
    <article className="group rounded-2xl border overflow-hidden bg-white hover:shadow">
      <div className="relative aspect-square">
        <img src={p.image} alt={p.titleAr} className="absolute inset-0 w-full h-full object-cover" />
        {p.oldPrice && (
          <div className="absolute top-2 end-2 px-2 py-1 rounded-lg bg-rose-600 text-white text-xs">عرض خاص</div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold line-clamp-1">{p.titleAr}</h3>
        <div className="mt-1 flex items-center gap-2">
          {oldp && <span className="text-slate-400 line-through text-sm">{oldp} ₪</span>}
          <span className="text-brand-dark font-bold">{price} ₪</span>
        </div>
        <div className="mt-2 flex gap-2">
          <a href={link} target="_blank" className="px-3 py-1.5 rounded-lg bg-brand text-white text-sm">اطلب واتساب</a>
          <button className="px-3 py-1.5 rounded-lg border text-sm">تفاصيل</button>
        </div>
      </div>
    </article>
  )
}
