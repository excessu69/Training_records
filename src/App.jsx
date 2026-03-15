import { useState } from "react";
import TrainingForm from "./components/TrainingForm";
import TrainingList from "./components/TrainingList";
import "./App.css";

function parseDate(dateString) {
  const [day, month, year] = dateString.split(".");
  return new Date(`20${year}`, month - 1, day);
}

function sortByDate(items) {
  return [...items].sort((a, b) => parseDate(b.date) - parseDate(a.date));
}

function App() {
  const [trainings, setTrainings] = useState([]);

  function handleAddTraining(date, distance) {
    setTrainings((prevTrainings) => {
      const existing = prevTrainings.find((item) => item.date === date);

      if (existing) {
        const updated = prevTrainings.map((item) =>
          item.date === date
            ? {
                ...item,
                distance: Number((item.distance + distance).toFixed(1)),
              }
            : item,
        );

        return sortByDate(updated);
      }

      const updated = [...prevTrainings, { date, distance }];
      return sortByDate(updated);
    });
  }

  function handleDeleteTraining(date) {
    setTrainings((prevTrainings) =>
      prevTrainings.filter((item) => item.date !== date),
    );
  }

  return (
    <div className="app">
      <TrainingForm onAddTraining={handleAddTraining} />
      <TrainingList items={trainings} onDelete={handleDeleteTraining} />
    </div>
  );
}

export default App;
