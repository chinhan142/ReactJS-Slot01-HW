import PricingCard from "./PricingCard";

export default function App() {
  const cardList = [
    {
      cardName: "Basic",
      cardPrice: 10000,
      cardColor: "#6366f1", // Indigo
    },
    {
      cardName: "Pro",
      cardPrice: 12000,
      cardColor: "#10b981", // Emerald
    },
    {
      cardName: "Enterprise",
      cardPrice: 0,
      cardColor: "#f43f5e", // Rose
    },
  ];

  return (
    <div className="pricing-grid">
      {cardList.map((card) => (
        <PricingCard key={card.cardName} card={card} />
      ))}
    </div>
  );
}
