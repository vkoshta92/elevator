import { useEffect, useState } from "react";
import { getCeilings, getHandrails } from "../api/api";

export default function Configurator() {
  const [ceilings, setCeilings] = useState([]);
  const [handrails, setHandrails] = useState([]);

  useEffect(() => {
    getCeilings().then((data) => {
      console.log("CEILINGS:", data);
      setCeilings(data);
    });

    getHandrails().then((data) => {
      console.log("HANDRAILS:", data);
      setHandrails(data);
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Ceiling Thumbnails</h2>
      {ceilings.map((item) => (
        <img
          key={item._id}
          src={item.image}
          alt={item.name}
          style={{
            width: 200,
            height: 120,
            display: "block",
            border: "2px solid green",
            marginBottom: 10
          }}
        />
      ))}

      <h2>Handrail Thumbnails</h2>
      {handrails.map((item) => (
        <img
          key={item._id}
          src={item.thumbimage || item.handimage}
          alt={item.name}
          style={{
            width: 200,
            height: 80,
            display: "block",
            border: "2px solid blue",
            marginBottom: 10
          }}
        />
      ))}
    </div>
  );
}
