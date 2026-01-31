import brandStripImage from '../assets/footer_with_fmcg_logos.png';

export function BrandStrip() {
  return (
    <section className="w-full bg-[#E8F5F2] border-t border-gray-200">
      <div className="h-56 sm:h-60 md:h-64">
        <img
          src={brandStripImage}
          alt="FMCG Brands"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
