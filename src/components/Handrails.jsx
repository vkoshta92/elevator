export default function Handrails({ handrails = [], onSelect }) {
  console.log("HANDRAILS RECEIVED:", handrails);

  if (!handrails.length) {
    return <p>No handrails found</p>;
  }

  return (
    <div>
      <h3>Handrails</h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 12
      }}>
        {handrails.map((item) => (
          <div
            key={item._id}
            onClick={() => {
              console.log("HANDRAIL CLICKED:", item.handimage);
              onSelect(item); // 🔥 THIS CHANGES PREVIEW
            }}
            style={{
              border: "1px solid #ccc",
              padding: 6,
              cursor: "pointer",
              background: "#fff"
            }}
          >
            <img
              src={item.thumbimage}   // 🔥 THUMB IMAGE ONLY
              alt={item.name}
              style={{
                width: "100%",
                height: 80,          // 🔥 REQUIRED
                objectFit: "contain",
                display: "block"
              }}
              onError={() =>
                console.log("IMAGE FAILED:", item.thumbimage)
              }
            />
            <p style={{ textAlign: "center" }}>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
