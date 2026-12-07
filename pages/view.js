import { useEffect, useState } from "react";
import Head from "next/head";
import { fetchSummaries } from "../lib/firebase";
import GradeTable from "../components/GradeTable";

export default function ViewPage() {
  const [summaries, setSummaries] = useState({});
  const [error, setError] = useState("");

  async function load(force) {
    setError("");
    try {
      setSummaries(await fetchSummaries(force));
    } catch (e) {
      setError("Could not load data right now. Please try again later.");
    }
  }

  useEffect(() => {
    load(false);
  }, []);

  return (
    <div className="container">
      <Head>
        <title>Grade Tracker - View</title>
      </Head>

      <div className="top-bar">
        <div>
          <h1>Grade Tracker</h1>
          <p className="subtitle">Minimum marks reported for each grade.</p>
        </div>
        <button className="secondary" onClick={() => load(true)}>Refresh</button>
      </div>

      {error && <p style={{ color: "#f87171" }}>{error}</p>}
      <GradeTable summaries={summaries} />
    </div>
  );
}