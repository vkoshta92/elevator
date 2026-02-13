const ElevatorSVG = ({ handrail, ceiling }) => {
  return (
    <svg width="350" height="500" viewBox="0 0 350 500">
      <rect x="10" y="10" width="330" height="480" fill="#f3f3f3" stroke="#999"/>

  
      {ceiling && (
        <image
          href={ceiling.image}
          x="20"
          y="20"
          width="310"
          height="80"
          preserveAspectRatio="xMidYMid slice"
        />
      )}

   
      {handrail && (
        <image
          href={handrail.handimage}
          x="30"
          y="300"
          width="290"
          height="30"
          preserveAspectRatio="xMidYMid slice"
        />
      )}
    </svg>
  );
};

export default ElevatorSVG;
