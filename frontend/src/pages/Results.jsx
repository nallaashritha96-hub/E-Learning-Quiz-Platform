
import React, { useEffect, useState } from "react";
import api from "../api";
import { getUser } from "../App";

export default function Results() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const isAdmin = getUser()?.role === "admin";

  useEffect(() => {
    async function loadResults() {
      try {
        setLoading(true);
        setError("");

        const url = isAdmin
          ? "/quizzes/results/all"
          : "/quizzes/results/mine";

        const { data } = await api.get(url);

        setResults(data.results || []);
      } catch (err) {
        console.log("Results Error:", err.response?.data || err);
        setError(
          err.response?.data?.message || "Could not load results"
        );
      } finally {
        setLoading(false);
      }
    }

    loadResults();
  }, [isAdmin]);

  if (loading) {
    return <h2>Loading results...</h2>;
  }

  return (
    <div>
      <h1>{isAdmin ? "Student Results" : "My Results"}</h1>

      {error && <p className="error">{error}</p>}

      {!error && results.length === 0 && (
        <p>No quiz results available.</p>
      )}

      {results.length > 0 && (
        <div className="card table-container">
          <table>
            <thead>
              <tr>
                {isAdmin && <th>Student</th>}
                <th>Course</th>
                <th>Quiz</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {results.map(result => (
                <tr key={result._id}>
                  {isAdmin && (
                    <td>
                      {result.student?.name || "Unknown"}
                      <br />
                      {result.student?.email || ""}
                    </td>
                  )}

                  <td>{result.course?.title || "Unknown"}</td>
                  <td>{result.quiz?.title || "Unknown"}</td>
                  <td>{result.score} / {result.total}</td>
                  <td>
                    {result.createdAt
                      ? new Date(result.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
