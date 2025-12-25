import { shuffleUsers } from '@utils/shuffleUsers';
import { feedbacks } from '@constants/feedbacks';

import Avatar from '@components/Avatar';
import Rating from '@components/Rating';

const socialProofs = shuffleUsers(feedbacks).slice(0, 5);

const SocialProofSection = () => {
  return (
    <section className="social-proof flex items-center gap-3">
      <div className="avatar-profiles flex -space-x-2">
        {socialProofs.map((proof, i) => <Avatar key={i} src={proof.avatar} alt={proof.name} className={"size-8.5 outline-4 border-content-bg"} />
        )}
      </div>
      <div className="rating-container space-y-1">
        <Rating />
        <span className='text-foreground text-sm'>Trusted by 100+ Users</span>
      </div>
    </section>
  )
}

export default SocialProofSection
