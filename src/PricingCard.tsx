import React from "react";
import type { PricingCard as CardType } from "./interface/pricing-card.interface";

export default function PricingCard({ card }: { card: CardType }) {
  const { cardName, cardPrice, cardColor } = card;

  return (
    <div
      className="pricing-card"
      style={{ "--theme-color": cardColor } as React.CSSProperties}
    >
      <div className="plan-name">{cardName}</div>

      <div className="price">
        {cardPrice === 0 ? "Contact" : `${cardPrice.toLocaleString()} VND`}
      </div>
      <div className="price-sub">/tháng</div>

      <ul className="features">
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
      </ul>

      <button className="btn">Get Started</button>
    </div>
  );
}
