import { useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ProjectInfo({ ceiling, handrail }) {
  const [projectName, setProjectName] = useState("");
  const [clientName, setClientName] = useState("");
  const pdfRef = useRef();

  const downloadPDF = async () => {
    const canvas = await html2canvas(pdfRef.current, {
      scale: 2
    });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save("GRC_Custom_Cab_Project.pdf");
  };

  return (
    <>
      {/* FORM + SUMMARY */}
      <div
        ref={pdfRef}
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 12,
          boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
          fontFamily: "'Helvetica', sans-serif"
        }}
      >
        <h2 style={{ marginBottom: 12, color: "#111" }}>
          Project Information
        </h2>

        {/* INPUT GROUP */}
        <div className="form-group">
          <label>Project Name</label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter project name"
          />
        </div>

        <div className="form-group">
          <label>Client Name</label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Enter client name"
          />
        </div>

        {/* SUMMARY SELECTED */}
        <div className="summary-section">
          <p><strong>Ceiling:</strong> {ceiling?.name || "Not selected"}</p>
          <p><strong>Handrail:</strong> {handrail?.name || "Not selected"}</p>
      
        </div>

      </div>

   
      <button
        onClick={downloadPDF}
        className="pdf-btn"
      >
        Download PDF
      </button>
    </>
  );
}
