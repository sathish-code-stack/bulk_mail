import React, { useState } from "react";
import BulkMail from "./components/BulkMail";
import EmailHistory from "./components/EmailHistory";

function App() {
  const [activeTab, setActiveTab] = useState("send");

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-black text-white p-5">
        <h1 className="text-2xl font-bold text-center">
          Bulk Mail Application
        </h1>
      </nav>

      <div className="flex justify-center gap-4 mt-6">
        <button onClick={() => setActiveTab("send")}
          className={`px-6 py-2 rounded-lg ${activeTab === "send" ? "bg-black text-white" : "bg-white text-gray-700"}`}>
          Send Email
        </button>

        <button onClick={() => setActiveTab("history")}
          className={`px-6 py-2 rounded-lg ${activeTab === "history" ? "bg-black text-white" : "bg-white text-gray-700"}`}>
          Email History
        </button>
      </div>

      {activeTab === "send" ? <BulkMail /> : <EmailHistory />}
    </div>
  );
}

export default App;
