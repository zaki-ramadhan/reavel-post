import PropTypes from "prop-types"

const TextArea = ({ id = '', placeholder = '', value = '', onChange, className = '' }) => {
    return (
        <textarea rows="4" minLength="1" maxLength="255" id={id} name={id} placeholder={placeholder} value={value} onChange={onChange} className={`inline-block text-sm text-foreground placeholder:text-muted resize-none border-[1.5px] border-muted-darker/60 rounded-xl ${className} p-3 outline-0 focus:outline-2
         outline-accent`} />
    )
}

TextArea.propTypes = {
    id: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    className: PropTypes.string
}

export default TextArea
