import { CTAButton } from '@components/Button'

const EmptyState = () => (
    <div className='w-full h-auto aspect-5/2 mt-6 rounded-4xl bg-background/40 backdrop-blur-sm border-2 border-border-card text-foreground grid place-content-center'>
        <span className='text-2xl text-center'>
            No Post Yet
        </span>
        <CTAButton to="/posts/create" className="mt-6">Create Your First Post</CTAButton>
    </div>
);

export default EmptyState