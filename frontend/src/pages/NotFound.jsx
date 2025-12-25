import { NavLink } from 'react-router'
import { PathDecoration } from '@components/Decorations';

const NotFound = () => {
  return (
    <section className='h-screen text-foreground flex flex-col items-center justify-center'>
      <PathDecoration />

      <div className='flex flex-col items-center justify-center gap-6'>
        <h1 className='text-4xl'>404 - Page Not Found</h1>

        <NavLink to="/" className='inline-block text-muted-darker font-medium-self-start rounded-full hover:bg-background-card hover:text-foreground/90 border-2 border-transparent duration-100 hover:px-3 hover:py-2.5 hover:border-muted-darker/50 focus:px-3 focus:py-2.5 focus:bg-background-card focus:text-foreground/90 focus:outline focus:outline-muted active:bg-border-card'><span className='inline-block text-base rotate-x-180 -translate-y-0.5 mr-1'>↩</span> Return Home</NavLink>
      </div>
    </section>
  )
}

export default NotFound
