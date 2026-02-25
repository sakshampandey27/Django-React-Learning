import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/health/")
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Backend status:</h2>
      <p>{status}</p>
    </div>
  );
}

export default App;