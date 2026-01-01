import KidCard from "./KidCard";

function Wishlist({ kids }) {
  return (
    <div className="grid">
      {kids.map((kid) => (
        <KidCard key={kid.id} kid={kid} />
      ))}
    </div>
  );
}

export default Wishlist;
