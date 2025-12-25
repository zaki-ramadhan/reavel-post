const Pagination = ({ totalPosts, postsPerPage, setCurrentPage, currentPage }) => {
  let pages = []

  const totalPages = Math.ceil(totalPosts / postsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    // show first and last index of page, also two values before them
    if (i === 1 ||
      i === totalPages ||
      (i >= currentPage - 2 && i <= currentPage + 2)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push('...')
    }
  }

  const handleClick = (e, page) => {
    e.target.blur();
    setCurrentPage(page);
  }

  const isActive = "bg-blue-900 border-muted-darker/70 rounded-tl-md rounded-br-md first:rounded-br-md first:rounded-tl-xl last:rounded-bl-md last:rounded-br-xl last:rounded-tl-xl"


  return (
    <div className="pagination mt-2 p-1 rounded-xl space-x-1 flex items-center justify-end">
      {pages.map((page, i) => {
        const firstPage = i === 0;
        const lastPage = i === pages.length - 1;

        const baseClasses = "size-10 text-foreground rounded-xl bg-background-card border-[1.7px] border-border-card select-none duration-100";

        const enabled = "cursor-pointer hover:border-muted-darker/50 hover:brightness-130 focus:bg-blue-950 focus:border-muted-darker/50 focus:brightness-130 active:border-muted-darker/70 active:brightness-180"

        const btnLabel =
          firstPage
            ? currentPage === 1
              ? 1
              : "First"
            : lastPage
              ? currentPage === totalPages
                ? totalPages
                : "Last"
              : page;

        return (
          <button
            key={i}
            onClick={(e) => handleClick(e, page)}
            disabled={typeof page === "string" ? true : false}
            className={`${baseClasses} ${firstPage || lastPage ? "w-fit px-3" : ""} ${page === currentPage ? isActive : ""} ${typeof page !== "string" ? enabled : ''}`}>
            {btnLabel}
          </button>
        )
      })}
    </div>
  )
}

export default Pagination
