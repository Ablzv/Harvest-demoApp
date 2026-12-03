type QuantityProps = {
  value: number;
  onDec: () => void;
  onInc: () => void;
  label: string;
};

export default function Quantity({ value, onDec, onInc, label }: QuantityProps) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" className="stepper-btn" onClick={onDec} aria-label={`− ${label}`}>
        −
      </button>
      <span className="stepper-value">{value}</span>
      <button type="button" className="stepper-btn" onClick={onInc} aria-label={`+ ${label}`}>
        +
      </button>
    </div>
  );
}
