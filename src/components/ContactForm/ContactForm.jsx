import { Formik, Form, Field, ErrorMessage } from "formik";
import { useId } from "react";
import * as Yup from "yup"
import css from "./ContactForm.module.css"


const ContactForm = ({ onSubmit }) => {
    const nameFieldId = useId();
    const numberFieldId = useId();
    return (
        <Formik initialValues={{ name: "", number: ""}} 
        onSubmit={(values, actions) => {
            onSubmit(values);
            actions.resetForm();
        }} 
        validationSchema={userSchema}>
            <Form className={css.contactForm}>
                
                <label className={css.label} htmlFor={nameFieldId}>Name</label>
                <Field className={css.field} name="name" id={nameFieldId} autoComplete="on" />
                <ErrorMessage name="name" component="div" className={css.error} />
                
                <label className={css.label} htmlFor={numberFieldId}>Number</label>
                <Field className={css.field} name="number" id={numberFieldId} autoComplete="on" />
                <ErrorMessage name="number" component="div" className={css.error} />

                <button className={css.formButton} type="submit">Add Contact</button>
            </Form>
        </Formik>
        )
};

const userSchema = Yup.object().shape({
    name: Yup.string().min(3).max(50).required("Name is required"),
    number: Yup.string().min(5).max(15).required("Number is required")
}) 

export default ContactForm;