import { useState, useEffect } from "react";
import Home from "./components/Home";
import Create from "./components/Create";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import { Analytics } from "@vercel/analytics/react";

function App() {
  const [page, setPage] = useState("home");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const querySnapshot = await getDocs(collection(db, "questions"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setQuestions(data);
      } catch (err) {
        console.error("Failed to fetch questions:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700 text-xl">
        Loading questions...
      </div>
    );
  }

  return (
    <>
      {page === "home" ? (
        <Home
          questions={questions}
          setQuestions={setQuestions}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          goCreate={() => setPage("create")}
        />
      ) : (
        <Create
          goHome={() => setPage("home")}
          setQuestions={setQuestions}
        />
      )}

      {/* Vercel Analytics */}
      <Analytics />
    </>
  );
}

export default App;

