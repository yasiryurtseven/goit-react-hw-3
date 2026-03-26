import css from "./Contact.module.css"
import { IoPerson } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";

const Contact = ({ data: {id, name, number}, onDelete}) => {
    return(
        <>
        <div className={css.contact}>
            
            <p className={css.contact__name}><IoPerson className={css.contact__icon} />{name}</p>
            <p className={css.contact__number}><FaPhone className={css.contact__icon} />{number}</p>
        </div>
        <button onClick={() => onDelete(id)} className={css.contact__delete}>Delete</button>
        </>
        
    )
}
export default Contact;