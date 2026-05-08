function NoteCard(props) {

  return (
    <div
      style={{
        background: "#e2e8f0",
        padding: "20px",
        borderRadius: "10px",
        width: "220px",
      }}
    >

      <h3>{props.title}</h3>

      <p>{props.description}</p>

      <button
        onClick={props.deleteNote}
        style={{
          marginTop: "10px",
          padding: "8px 12px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>

    </div>
  );
}

export default NoteCard;