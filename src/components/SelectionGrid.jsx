const SelectionGrid = ({ data, onSelect, type }) => {
  return (
    <div className="grid">
      {data.map((item) => (
        <div
          key={item._id}
          className="card"
          onClick={() => onSelect(item)}
        >
          <img
            src={type === "handrail" ? item.thumbimage : item.image}
            alt={item.name}
          />
          <p>{item.name}</p>
        </div>
      ))}
    </div>
  );
};

export default SelectionGrid;
