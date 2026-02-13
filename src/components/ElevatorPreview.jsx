export default function ElevatorPreview({ ceiling, handrail }) {
  return (
    <div
      id="preview-area"
      style={{
        position: "relative",
        width: 360,
        height: 600,
        border: "2px solid #000",
        overflow: "hidden"
      }}
    >
      
      <img
        src="/cabin-bg.png"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 1
        }}
      />

      
      {ceiling && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 90,
            zIndex: 5,
            overflow: "hidden"
          }}
        >
          <img
            src={ceiling.image}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain"
            }}
          />
        </div>
      )}

  
      {handrail && (
        <div
          style={{
            position: "absolute",
            top: 380,
            left: 40,
            width: 280,
            height: 28,
            zIndex: 10,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <img
            src={handrail.handimage}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain"
            }}
          />
        </div>
      )}
    </div>
  );
}
