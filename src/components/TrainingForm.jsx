import { useState } from "react";

function isValidDate(date) {
  return /^\d{2}\.\d{2}\.\d{2}$/.test(date);
}

function isValidDistance(distance) {
  return !isNaN(distance) && Number(distance) > 0;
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
      setDateError("Введите дату");
      isValid = false;
    } else if (!isValidDate(date)) {
      setDateError("Формат: ДД.ММ.ГГ");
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

    onAddTraining(date, Number(distance));

    setDate("");
    setDistance("");
  }

  return (
    <form className="training-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Дата (ДД.ММ.ГГ)</label>

        <input
          className="form-input"
          type="text"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {dateError && <div className="field-error">{dateError}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Пройдено км</label>

        <input
          className="form-input"
          type="text"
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
