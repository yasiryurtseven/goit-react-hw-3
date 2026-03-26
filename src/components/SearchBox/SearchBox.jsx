import css from "./SearchBox.module.css"

const SearchBox = ({value, onChange}) => {
    const handleChange = (event) => {
        onChange(event.target.value);
    }

    return (
        <div className={css.searchBox}>
        <label className={css.label} htmlFor="search">Find contacts by name</label>
        <input
            className={css.input}
            id="search"
            type="text"
            value={value}
            onChange={handleChange}
        />
        </div>
        
        
        
    );
}
export default SearchBox;