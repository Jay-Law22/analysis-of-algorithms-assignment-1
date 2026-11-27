import { Link } from "react-router-dom";

function AlgorithmCard({ algorithm }) {
  return (
    <Link
      to={`/algorithms/${algorithm.slug}`}
      className="algorithm-card"
    >
      <div className="algorithm-card-top">

        <span className="algorithm-number">
          {algorithm.number}
        </span>

        <span className="algorithm-arrow">
          ↗
        </span>

      </div>

      <h3>
        {algorithm.name}
      </h3>

      <p>
        {algorithm.description}
      </p>

      <div className="algorithm-card-footer">

        <span>
          COMPLEXITY
        </span>

        <strong>
          {algorithm.complexity}
        </strong>

      </div>
    </Link>
  );
}

export default AlgorithmCard;