import { NavLink } from 'react-router'

const Button = ({
    onClick,
    className = '',
    children }) => {
    return (
        <button onClick={onClick} className={`inline-block w-fit p-3 rounded-xl border-2 border-gray-700  duration-100 cursor-pointer ${className}`}>
            {children}
        </button>
    )
}

const CTAButton = ({
    isNotLink = false,
    onClick,
    to = '/',
    disabled = false,
    className = '',
    children,
    ...rest }) => { // ...rest is for rest props which not written explicitely

    // if not a NavLink then wrap it with button not NavLink
    const Wrapper = isNotLink ? 'button' : NavLink;

    return (
        <Wrapper {...(isNotLink ? { onClick, disabled, ...rest } : { to })} className={`px-4 py-3 rounded-xl font-medium text-foreground text-sm border-blue-700 bg-accent-darker duration-100 hover:bg-blue-700 focus:bg-blue-700 active:bg-blue-800 ${className} ${disabled ? 'cursor-default opacity-50' : 'cursor-pointer'}`}>
            {children}
        </Wrapper>
    )
}

const NavButton = ({
    to = '/',
    className = '',
    children }) => {
    return (
        <NavLink to={to} className={`inline-block place-self-start text-sm text-muted font-medium rounded-full hover:bg-background-card hover:text-foreground border-2 border-transparent duration-100 cursor-pointer hover:px-3 hover:py-1.5 hover:border-muted-darker/50 focus:px-3 focus:py-1.5 focus:bg-background-card focus:text-foreground/90 focus:outline-0 focus:border-2 focus:border-muted-darker/80 active:bg-border-card ${className}`}>
            {children}
        </NavLink>
    )
}

export default Button
export { NavButton, CTAButton }