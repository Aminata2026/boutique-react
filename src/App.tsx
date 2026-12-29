import { useState } from "react";
import type { Produit, LignePanier } from "./types.ts";
import { Panier } from "./components/Panier";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import { catalogue } from "./catalogue.ts";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { BarreFiltres } from "./components/BarreFiltres";


function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
  }
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");
  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
  const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
  const bonNom = p.nom.toLowerCase().includes(texte);
  return bonneCategorie && bonNom;
});
  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
    <BarreFiltres
      recherche={recherche}
      categorie={categorie}
      onRechercheChange={setRecherche}
      onCategorieChange={setCategorie}
    />
  <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
  </section>
        <Panier ligne={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;