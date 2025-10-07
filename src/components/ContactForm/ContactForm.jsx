import { useDispatch } from "react-redux";
import { addContact } from "../../Redux/ContactsOps/contactsOps";
import css from "./ContactForm.module.css";

const ContactForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault(); //

    const form = event.target;
    const name = form.elements.name.value;
    const number = form.elements.number.value;

    if (name === "" || number === "") {
      alert("Please fill in both fields.");
      return;
    }

    dispatch(addContact({ name, number }));

    form.reset();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.label}>
        Name
        <input type="text" name="name" className={css.input} />
      </label>
      <label className={css.label}>
        Number
        <input type="tel" name="number" className={css.input} />
      </label>
      <button type="submit" className={css.button}>
        Add contact
      </button>
    </form>
  );
};

export default ContactForm;
