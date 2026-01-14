import OptionButton from "./OptionButton";
import { doc, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";

function Home({ questions, setQuestions, currentIndex, setCurrentIndex, goCreate }) {
  if (!questions || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-700 text-xl">No questions yet.</p>
        <button
          onClick={goCreate}
          className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition"
        >
          Create Question
        </button>
      </div>
    );
  }

  const q = questions[currentIndex];
  const options = Array.isArray(q.options) ? q.options : [];
  const totalVotes = options.reduce((a, b) => a + (b.votes || 0), 0);


  async function vote(index) {
    if (q.voted) return;

    const questionRef = doc(db, "questions", q.id);
    await updateDoc(questionRef, { [`options.${index}.votes`]: increment(1) });

    // update local state
    setQuestions(prev => {
      const updated = [...prev];
      updated[currentIndex] = {
        ...q,
        voted: true,
        options: q.options.map((o, i) =>
          i === index ? { ...o, votes: o.votes + 1 } : o
        ),
      };
      return updated;
    });
  }

  function next() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex flex-col justify-center items-center gap-6 p-4 relative">
      <button
        onClick={goCreate}
        className="absolute top-5 right-5 bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition"
      >
        Create
      </button>

      <h2 className="text-3xl font-bold text-center text-gray-800">{q.question}</h2>

      <div className="flex flex-col gap-4 w-full max-w-md">
        {options.map((o, i) => (
          <OptionButton
            key={i}
            option={o}
            voted={q.voted}
            total={totalVotes}
            onClick={() => vote(i)}
          />
        ))}
      </div>

      {q.voted && (
        <div className="mt-6 text-center">
          <p className="text-gray-700 mb-2">
            Posted by: <span className="font-semibold">{q.author || "Anonymous"}</span>
          </p>
          <button
            onClick={next}
            className="bg-green-500 text-white px-6 py-2 rounded shadow hover:bg-green-600 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
