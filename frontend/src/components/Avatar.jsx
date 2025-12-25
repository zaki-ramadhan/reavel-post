import PropTypes from "prop-types"

const Avatar = ({ src = '', alt = '', className = '' }) => {
    return (
        <img src={src} alt={alt} loading='lazy' className={`rounded-full aspect-square object-cover select-none ${className}`} />
    )
}

Avatar.protoTypes = {
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    className: PropTypes.string
}

export default Avatar
