import { shuffleUsers } from '@utils/shuffleUsers';
import { feedbacks } from '@constants/feedbacks';

import FeedbackCard from '@homePage/components/FeedbackCard';

const allShuffledUsers = shuffleUsers(feedbacks);

const usersForFirstRow = allShuffledUsers.slice(0, 14);
const usersForSecondRow = allShuffledUsers.slice(14, 27);

const FeedbackSection = ({ reversed = false }) => {

  const displayUsers = reversed ? usersForFirstRow : usersForSecondRow;

  return (
    <section className='container overflow-hidden relative before:absolute before:w-52 before:h-full before:left-0 before:top-0 before:bg-gradient-to-r before:from-background before:to-background/0 before:z-10 after:absolute after:w-52 after:h-full after:right-0 after:top-0 after:bg-gradient-to-l after:from-background after:to-background/0 after:z-10'>
      <div className={`group flex items-center gap-2 ${!reversed ? 'animate-infinite-scroll' : 'animate-infinite-scroll-reversed delay-200'} hover:[animation-play-state:paused]`}>
        {displayUsers.map((user, i) => {
          return (
            <FeedbackCard key={i} name={user.name} avatar={user.avatar} role={user.occupation} message={user.message} />
          )
        })}
      </div>
    </section>
  )
}

export default FeedbackSection
