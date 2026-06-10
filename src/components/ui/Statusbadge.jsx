export function StatusBadge({ status }) {

  const label = status
    .replace(/_/g, ' ')
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  function convertLabelToBtn(givenlabel) {
    switch (givenlabel) {
      case "Acceptée":
        return "btn-success"
        break;
      case "En Attente":
        return "btn-primary"
      default:
        break;
    }
  }

  return (
    <button className={"btn disabled " + convertLabelToBtn(label)}>
      {label}
    </button>
  );
}
