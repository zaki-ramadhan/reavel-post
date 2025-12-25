import PropTypes from 'prop-types';
import { NavLink } from 'react-router';

import Avatar from '@components/Avatar';

const pfpSource = "https://i.pinimg.com/736x/18/b5/b5/18b5b599bb873285bd4def283c0d3c09.jpg";

export const LoadingCard = () => {
    return (
        <div className='inline-block h-fit bg-muted-darker border border-muted rounded-4xl rounded-br-xl even:rounded-br-4xl even:rounded-bl-xl p-5'></div>
    )
}

const PostCard = ({
    isLink = false,
    to = '/',
    title,
    author,
    content,
    createdAt,
    className = ''
}) => {
    const Wrapper = isLink ? NavLink : 'div'; // 🔥 hanya ganti wrapper

    return (
        <Wrapper
            {...(isLink ? { to } : {})} // 🔥 "to" hanya dipakai kalau NavLink
            className={`inline-block bg-background-card border border-border-card rounded-4xl ${isLink ? 'rounded-br-xl even:rounded-br-4xl even:rounded-bl-xl' : 'h-fit'} p-5 ${className}`}
        >
            <div className='flex flex-col h-full'>
                <div className='flex items-center gap-4'>
                    <Avatar src={pfpSource} className="size-10" />
                    <div>
                        <h2 className='text-foreground text-base line-clamp-1'>{title}</h2>
                        <h3 className='text-muted text-sm mt-1 line-clamp-1'>{author}</h3>
                    </div>
                </div>
                <p className='mt-4 flex-grow text-foreground/80 line-clamp-4 text-sm leading-relaxed'>{content}</p>
                <span className="mt-2 px-2 py-1 text-muted text-xs self-end">{createdAt}</span>
            </div>
        </Wrapper>
    );
};

PostCard.propTypes = {
    isLink: PropTypes.bool,
    to: PropTypes.string,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string,
    className: PropTypes.string,
};

export default PostCard;
