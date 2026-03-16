import {
  Navbar,
  HeroSection,
  CollectionsSection,
  SignaturesSection,
  MaisonSection,
  ContactSection,
  Footer,
  SEO,
} from "@/components";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Joaillerie Bouakline | Haute Joaillerie à Tunis"
        description="Découvrez Joaillerie Bouakline à Tunis : collections de haute joaillerie, pièces signatures et rendez-vous personnalisés via WhatsApp."
      />
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <SignaturesSection />
      <MaisonSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
