import { useEffect, useState } from "react";
import { fetchCeilings, fetchHandrails } from "./api/api";
import ElevatorPreview from "./components/ElevatorPreview";
import ProjectInfo from "./components/ProjectInfo";

export default function App() {
  const [ceilings, setCeilings] = useState([]);
  const [handrails, setHandrails] = useState([]);

  const [selectedCeiling, setSelectedCeiling] = useState(null);
  const [selectedHandrail, setSelectedHandrail] = useState(null);

  const [step, setStep] = useState("CEILING");

  useEffect(() => {
    fetchCeilings().then(setCeilings);
    fetchHandrails().then(setHandrails);
  }, []);

  return (
    <div style={{ display: "flex", gap: 30, padding: 20 }}>
      {/* LEFT SIDE */}
      <div style={{ width: "40%" }}>
        {/* STEP TABS */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {["CEILING", "HANDRAIL", "PROJECT"].map((s) => (
            <button
              key={s}
              onClick={() => setStep(s)}
              style={{
                padding: "6px 12px",
                background: step === s ? "#333" : "#eee",
                color: step === s ? "#fff" : "#000",
                border: "none",
                cursor: "pointer"
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* CEILING SELECTION */}
        {step === "CEILING" &&
          ceilings.map((c) => (
            <div
              key={c._id}
              onClick={() => setSelectedCeiling(c)}
              style={{
                border: "1px solid #ccc",
                padding: 6,
                marginBottom: 10,
                cursor: "pointer"
              }}
            >
              <img
                src={c.image}
                style={{
                  width: "100%",
                  height: 80,
                  objectFit: "contain"
                }}
              />
              <p>{c.name}</p>
            </div>
          ))}

        {/* HANDRAIL SELECTION */}
        {step === "HANDRAIL" &&
          handrails.map((h) => (
            <div
              key={h._id}
              onClick={() => setSelectedHandrail(h)}
              style={{
                border: "1px solid #ccc",
                padding: 6,
                marginBottom: 10,
                cursor: "pointer"
              }}
            >
              <img
                src={h.thumbimage}
                style={{
                  width: "100%",
                  height: 60,
                  objectFit: "contain"
                }}
              />
              <p>{h.name}</p>
            </div>
          ))}

        {/* PROJECT INFO FORM */}
        {step === "PROJECT" && (
          <ProjectInfo
            ceiling={selectedCeiling}
            handrail={selectedHandrail}
          />
        )}
      </div>

      {/* RIGHT SIDE PREVIEW (ALWAYS VISIBLE) */}
      <div style={{ width: "60%" }}>
        <ElevatorPreview
          ceiling={selectedCeiling}
          handrail={selectedHandrail}
        />
      </div>
    </div>
  );
}
