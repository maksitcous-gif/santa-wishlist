function KidCard({ kid }) {
  return (
    <div className={`card ${!kid.naughty ? "nice" : "naughty"}`}>
      <h2>{kid.name} 🎄</h2>
      <p>Alder: {kid.age}</p>

      <ul>
        {kid.wishlist.map((item, index) => (
          <li key={index}>🎁 {item}</li>
        ))}
      </ul>

      {!kid.naughty && <span className="badge">SNILT BARN ⭐</span>}
    </div>
  );
}

export default KidCard;
