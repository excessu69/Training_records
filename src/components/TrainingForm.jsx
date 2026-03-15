import { useState } from "react";

function isValidDistance(distance) {
  return !isNaN(distance) && Number(distance) > 0;
}

function formatDate(date) {
  const [year, month, day] = date.split("-");
  return `${day}.${month}.${year.slice(-2)}`;
}

function TrainingForm({ onAddTraining }) {
  const [date, setDate] = useState("");
  const [distance, setDistance] = useState("");

  const [dateError, setDateError] = useState("");
  const [distanceError, setDistanceError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    let isValid = true;

    setDateError("");
    setDistanceError("");

    if (!date) {
      setDateError("Выберите дату");
      isValid = false;
    }

    if (!distance) {
      setDistanceError("Введите километры");
      isValid = false;
    } else if (!isValidDistance(distance)) {
      setDistanceError("Введите корректное число километров");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    onAddTraining(formatDate(date), Number(distance));

    setDate("");
    setDistance("");
  }

  return (
    <form className="training-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Дата</label>

        <input
          className="form-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {dateError && <div className="field-error">{dateError}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Пройдено км</label>

        <input
          className="form-input"
          type="number"
          step="0.1"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />

        {distanceError && <div className="field-error">{distanceError}</div>}
      </div>

      <button className="form-button">OK</button>
    </form>
  );
}

export default TrainingForm;
