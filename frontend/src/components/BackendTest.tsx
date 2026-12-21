/*
import { useEffect, useState } from "react";
import { checkBackend } from "../../services/api";

function BackendTest() {
  const [message, setMessage] = useState("Connecting...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const testConnection = async () => {
      try {
        const data = await checkBackend();
        setMessage(data.message);
      } catch (error) {
        setMessage("Backend connection failed!");
      } finally {
        setLoading(false);
      }
    };

    testConnection();
  }, []);

  return (
    <div>
      <h2>Backend Connection Test</h2>
      <p>{loading ? "Please wait..." : message}</p>
    </div>
  );
}

export default BackendTest;
*/

import { useState } from "react";
import { optimizeCost } from "../../services/api";

function BackendTest() {
  const [result, setResult] = useState<any>(null);

  const handleOptimize = async () => {
    try {
      const data = await optimizeCost(100);
      setResult(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={handleOptimize}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Test Optimization
      </button>

      {result && (
        <pre className="mt-4">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default BackendTest;