import { LoadingIcon } from '@components/Decorations';

const LoadingState = ({ className = '' }) => (
    <div className={`text-foreground mx-auto animate-pulse ${className}`}>
        <LoadingIcon className='mx-auto mb-4 size-8.5 text-current animate-spin' />
        <span className='font-medium text-center text-current'>
            Loading...
        </span>
    </div>
);

export default LoadingState