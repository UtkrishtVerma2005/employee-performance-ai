import React from "react";

const RecommendationCard = ({
  result
}) => {

  const formattedResult =
    result
    .replace(/1\./g, "\n\n1.")
    .replace(/2\./g, "\n\n2.")
    .replace(/3\./g, "\n\n3.")
    .replace(/4\./g, "\n\n4.");

  return (

    <div className="recommendation-card">

      <h2>
        AI Recommendation
      </h2>

      <p
        style={{
          whiteSpace: "pre-line"
        }}
      >
        {formattedResult}
      </p>

    </div>
  );
};

export default RecommendationCard;