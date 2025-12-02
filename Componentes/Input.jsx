import "./Styles/input.css";

export default function Input({ label, type, value, onChange, name }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input 
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}
