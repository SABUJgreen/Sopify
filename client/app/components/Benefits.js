export default function Benefits() {
  const items = [
    {
      title: "Barrier-first formulas",
      text: "Dermatologist tested, fragrance-free, and designed to calm reactive skin."
    },
    {
      title: "Clinically dosed actives",
      text: "Potent ingredients with gentle delivery systems for daily use."
    },
    {
      title: "Results you can feel",
      text: "Visible glow and softness in 7–14 days with consistent routines."
    }
  ];

  return (
    <div className="grid-3">
      {items.map((item) => (
        <div className="card" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
