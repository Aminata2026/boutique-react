import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue.ts"; // adapte au nom de ton fichier

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <CarteProduit produit={catalogue[0]} />
    </>
  );
}

export default App;
