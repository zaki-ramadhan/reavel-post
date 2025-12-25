import PropTypes from "prop-types"

const Label = ({ htmlFor = '', className = '', children }) => {
    return (
        <label htmlFor={htmlFor} className={`mb-3 text-foreground font-medium ${className} after:content-[":"]`}>
            {children}
        </label>
    )
}

Label.propTypes = {
    htmlFor: PropTypes.string.isRequired,
    className: PropTypes.string,
    children: PropTypes.node,
}

export default Label