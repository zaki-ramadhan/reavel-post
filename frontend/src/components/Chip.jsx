const Chip = ({ children, className = '' }) => {
  return (
    <span className={`chip p-2 place-self-start rounded-full border-[1.3px] border-gray-700/70 ${className}`}>
      {children}
    </span>
  )
}

export default Chip
