import {
  TruckIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  HeadphonesIcon
} from
  'lucide-react';
export function TrustBenefits() {
  const benefits = [
    {
      icon: <TruckIcon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1} />,
      title: 'Brza dostava',
      description: 'Dostava u roku 2-4 dana'
    },
    {
      icon:
        <RefreshCwIcon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1} />,

      title: 'Zamjena Veličine',
      description: 'Unutar 7 dana'
    },
    {
      icon:
        <ShieldCheckIcon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1} />,

      title: 'Sigurno plaćanje',
      description: 'Isključivo provjereni servisi'
    },
    {
      icon:
        <HeadphonesIcon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1} />,

      title: 'Premium Podrška',
      description: 'Uvijek smo tu za vas'
    }];

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          {benefits.map((benefit, index) =>
            <div key={index} className="flex flex-col items-center text-center group cursor-default">
              <div className="text-[#0F0F10] mb-5 group-hover:-translate-y-1 transition-transform duration-500">{benefit.icon}</div>
              <h3 className="font-heading font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#0F0F10] mb-2">
                {benefit.title}
              </h3>
              <p className="text-xs text-[#7A7A7A] font-light tracking-wider">
                {benefit.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>);

}