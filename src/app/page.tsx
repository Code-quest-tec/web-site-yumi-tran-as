import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Servicos } from '@/components/sections/Servicos';
import { Sobre } from '@/components/sections/Sobre';
import { Instagram } from '@/components/sections/Instagram';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Servicos />
      <Sobre />
      <Instagram />
      <Footer />
    </>
  );
}

