
import React, { useEffect, useState } from "react";
import axios from "axios";

function EmailHistory() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/emails/history`);
      setEmails(response.data.emails);
    } catch (error) {
      console.log("Error fetching email history:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) {
    return <p className="text-center mt-6">Loading history...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Email History
      </h2>

      {emails.length === 0 ? (
        <p className="text-center text-gray-500">
          No email history available.
        </p>
      ) : (
        <div className="space-y-4">
          {emails.map((email) => (
            <div key={email._id} className="border rounded-lg p-4">
              <h3 className="font-bold text-lg">
                {email.subject}
              </h3>

              <p className="text-gray-600 mt-2">
                {email.body}
              </p>

              <p className="text-sm mt-2">
                <strong>Recipients:</strong>{" "}
                {email.recipients.join(", ")}
              </p>

              <p className="text-sm mt-2">
                <strong>Status:</strong>{" "}
                <span className={email.status === "Sent" ? "text-green-600" : "text-red-600"}>
                  {email.status}
                </span>
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(email.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmailHistory;
    