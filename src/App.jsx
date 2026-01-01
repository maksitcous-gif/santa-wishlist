import "./App.css";
import { kidsWishlist } from "./data/kidsWishlist";
import Wishlist from "./components/Wishlist";

function App() {
  return (
    <div className="app">
      <h1>🎅 Nissens Ønskelister 🎄</h1>
      <p>Alle barnas ønsker samlet på ett magisk sted ✨</p>
      <Wishlist kids={kidsWishlist} />
    </div>
  );
}

export default App;
