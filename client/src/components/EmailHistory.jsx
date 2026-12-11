
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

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

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this email?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/emails/${id}`
      );
      alert(res.data.message);

      // Remove deleted email from the screen
      setEmails((prevEmails) =>
        prevEmails.filter((email) => email._id !== id)
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete email");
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

              <div className="flex justify-between items-center mt-2">
                <p className="text-sm">
                  <strong>Recipients:</strong>{" "}
                  {email.recipients.join(", ")}
                </p>

                <button onClick={() => handleDelete(email._id)} 
                  className="text-red-500 hover:text-red-700 ml-4"
                  title="Delete email">
                  <Trash2 size={20} />
                </button>
              </div>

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
