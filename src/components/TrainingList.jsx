function TrainingList({ items, onDelete }) {
  return (
    <div className="training-list-wrapper">
      <div className="training-list-header">
        <span>Дата (ДД.ММ.ГГ)</span>
        <span>Пройдено км</span>
        <span>Действия</span>
      </div>

      <div className="training-list">
        {items.map((item) => (
          <div className="training-row" key={item.date}>
            <span>{item.date}</span>
            <span>{item.distance}</span>
            <span className="actions">
              <button className="action-button" type="button">
                ✎
              </button>
              <button
                className="action-button"
                type="button"
                onClick={() => onDelete(item.date)}
              >
                ✘
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrainingList;
