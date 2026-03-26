import Contact from "../Contact/Contact.jsx"
import css from "./ContactList.module.css"


const ContactList = ({ contacts, onDelete }) => {
    return (
        <div className={css.contactListContainer}>
            <ul className={css.contactList}>
                {contacts.map((contact) => (
                    <li className={css.contactList__item} key={contact.id}>
                        <Contact data={contact} onDelete={onDelete}/>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default ContactList;