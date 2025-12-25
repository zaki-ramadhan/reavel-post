import PropTypes from 'prop-types'; // third-party strict type for props
import Chip from '@components/Chip';
import Avatar from '@components/Avatar';

const Card = ({ name, avatar, role, message }) => {
  return (
    <div className="relative min-w-88 h-fit bg-background-card px-4 py-6 flex gap-4 justify-start items-start rounded-xl border border-gray-700/70 duration-150 select-none overflow-hidden group-hover:opacity-60 hover:opacity-100 hover:border-gray-600 before:absolute before:inset-0 before: before:from-content-bg be fore:to-background-card">
      <Avatar src={avatar} alt={`Profile ${name}`} className="size-10" />
      <div>
        <div className='flex justify-between items-center'>
          <h1 className='max-w-40 text-sm overflow-hidden text-ellipsis text-nowrap'>{name}</h1>
          <Chip className="text-xs px-2 py-1 text-accent-lighter/85 text-nowrap text-ellipsis max-w-28 overflow-hidden">{role}</Chip>
        </div>
        <p className="mt-2 text-sm line-clamp-3 text-muted">{message}</p>
      </div>
    </div>
  )
}

// stritch type using external library (PropTypes)
Card.propTypes = {
  name: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
}

export default Card
