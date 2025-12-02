import "./Styles/select.css";

export default function Select({ label, name, value, onChange }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <select name={name} value={value} onChange={onChange} required>
        <option value="">Selecciona uno</option>
        <option value="CC">Cédula Ciudadana</option>
        <option value="TI">Tarjeta de Identidad</option>
      </select>
    </div>
  );
}
