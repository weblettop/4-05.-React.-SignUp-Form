
import styles from "./Checkbox.module.css";

function Checkbox({ name, checked, onChange }) {
  return (
    <input
      type="checkbox"
      name={name}
      checked={checked}
      onChange={onChange}
      className={styles.checkbox}
          />
  );
}
export default Checkbox