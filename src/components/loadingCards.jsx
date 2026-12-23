import {
  CARD_STYLE,
  GRID_STYLE,
  LINE_STYLE,
  SHORT_LINE_STYLE,
} from "../styles/loadingCardsStyles";

const LoadingCards = () => (
  <div className={GRID_STYLE} aria-hidden="true">
    {[1, 2, 3].map((card) => (
      <div key={card} className={CARD_STYLE}>
        <div className={SHORT_LINE_STYLE} />
        <div className={LINE_STYLE} />
        <div className={LINE_STYLE} />
        <div className={LINE_STYLE} />
      </div>
    ))}
  </div>
);

export default LoadingCards;
