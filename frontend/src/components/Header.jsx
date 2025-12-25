import { NavLink } from 'react-router';

import { NavButton } from '@components/Button';

const Header = ({ children }) => {
    return (
        <header className="fixed top-0 left-0 w-full min-h-18 px-16 py-4 flex items-center justify-between backdrop-blur-xs z-50 duration-150 hover:backdrop-brightness-90 focus-within:backdrop-brightness-90">
            <NavLink to="/" title='Home Page' className='brand-logo h-fit text-foreground text-shadow-[0_0_14px_rgba(0,0,0,1)] font-medium hover:text-foreground/90 active:text-foreground/70'>Reavel Post.</NavLink>
            {!children ? (
                <ul className='flex gap-4 items-center'>
                    <li>
                        <NavButton to="/about/reavel-post">About</NavButton>
                    </li>
                    <li>
                        <NavButton to="/posts">Collection</NavButton>
                    </li>
                </ul>
            ) : (
                <ul className='flex gap-4 items-center'>
                    <li>
                        <NavButton to="/about/reavel-post">About</NavButton>
                    </li>
                    {children}
                </ul>
            )}
        </header>
    )
}

export default Header
