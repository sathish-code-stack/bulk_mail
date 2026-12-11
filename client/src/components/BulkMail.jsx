import React, { useState } from "react";
import axios from "axios";

function BulkMail() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailList = recipients
      .split(",")
      .map((email) => email.trim())
      .filter((email) => email !== "");

    if (!subject || !body || emailList.length === 0) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/emails/send`,
        {
          subject,
          body,
          recipients: emailList,
        }
      );
      alert(response.data.message);

      setSubject("");
      setBody("");
      setRecipients("");
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to send emails"
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Send Bulk Emails
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-2">Subject</label>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter email subject"
            className="w-full border p-3 rounded-lg"
            required/>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Recipient Emails
          </label>
          <textarea value={recipients} onChange={(e) => setRecipients(e.target.value)}
            placeholder="Enter emails separated by commas"
            rows="3"
            className="w-full border p-3 rounded-lg" required />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Email Body
          </label>
          <textarea value={body} onChange={(e) => setBody(e.target.value)}
            placeholder="Write your email message" rows="6"
            className="w-full border p-3 rounded-lg" required />
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-black disabled:bg-gray-400">
          {loading ? "Sending..." : "Send Emails"}
        </button>
      </form>
    </div>
  );
}

export default BulkMail;
