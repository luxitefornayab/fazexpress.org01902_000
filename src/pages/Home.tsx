import { Hero } from '../components/Hero';
import { Categories } from '../components/Categories';
import { Features } from '../components/Features';
import { Procurement } from '../components/Procurement';
import { BrandStrip } from '../components/BrandStrip';

export function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Features />
      <Procurement />
      <BrandStrip />
    </>
  );
}
