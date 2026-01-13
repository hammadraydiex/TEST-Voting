import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

function Create({ goHome }) {
  const [author, setAuthor] = useState("Anonymous");
  const [question, setQuestion] = useState("");
  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!question || !opt1 || !opt2) {
      alert("All fields except name are required");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "questions"), {
        author: author || "Anonymous",
        question,
        options: [
          { text: opt1, votes: 0 },
          { text: opt2, votes: 0 },
        ],
        voted: false,
      });

      // Reset form
      setAuthor("Anonymous");
      setQuestion("");
      setOpt1("");
      setOpt2("");

      goHome();
    } catch (error) {
      console.error("Error adding question:", error);
      alert("Failed to create question. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex flex-col items-center justify-center gap-4 p-4">
      <h2 className="text-3xl font-bold mb-4 text-gray-800">Create Question</h2>

      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Your Name (Optional)"
        className="border p-3 w-80 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Question *"
        className="border p-3 w-80 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        value={opt1}
        onChange={(e) => setOpt1(e.target.value)}
        placeholder="Option 1 *"
        className="border p-3 w-80 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        value={opt2}
        onChange={(e) => setOpt2(e.target.value)}
        placeholder="Option 2 *"
        className="border p-3 w-80 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={submit}
        disabled={loading}
        className="mt-2 bg-green-500 text-white px-6 py-2 rounded shadow hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}

export default Create;
