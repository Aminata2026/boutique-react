import type { LignePanier } from "../types";
import { totalPanier } from "../panier.ts";
import { formatPrix } from "../outils.ts";
type LigneProps = {
    ligne : LignePanier [];
    onRetirer: (idProduit: number) => void;
};
export function Panier ({ligne, onRetirer}:LigneProps){
    return(
    <aside className="panier">
      <h2>Mon panier</h2>

      {ligne.length === 0 && <p>Votre panier est vide.</p>}

      <ul>
        {ligne.map((ligne) => (
          <li key={ligne.produit.id}>
            {ligne.quantite} x {ligne.produit.nom} :{" "}
            {formatPrix(ligne.produit.prix * ligne.quantite)}{" "}
            <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>

      <p className="total">
        Total : <strong>{formatPrix(totalPanier(ligne))}</strong>
      </p>
    </aside>
  );

}

