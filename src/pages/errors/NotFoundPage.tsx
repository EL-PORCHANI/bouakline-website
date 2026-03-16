import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SEO } from "@/components/shared/SEO";

const NotFoundPage = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("Erreur 404 : tentative d'accès à une route inexistante :", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <SEO
        title="Page Non Trouvée | Joaillerie Bouakline"
        description="La page demandée n'existe pas. Retournez à l'accueil de Joaillerie Bouakline."
      />
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold">404</h1>
        <p className="mb-4 text-2xl text-foreground/80">Oups ! Page non trouvée</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
