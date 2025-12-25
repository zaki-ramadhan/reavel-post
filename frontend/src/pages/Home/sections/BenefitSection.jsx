import { benefits } from '@constants/benefits';
import BenefitCard from '@homePage/components/BenefitCard';

const BenefitSection = ({ className }) => {
  return (
    <section className={`flex flex-col gap-2 ${className}`}>
      {/* <h2 className="white font-semibold text-lg text-left">What Makes us Different:</h2> */}
      <ul className="group/list list-none space-y-2 text-sm/6 text-muted">
        {/* 2. Gunakan .map() untuk me-render list */}
        {benefits.map((item) => (
          <BenefitCard
            key={item.title}
            title={item.title}
            description={item.description}
          />
        ))}
      </ul>
    </section>
  );
};

export default BenefitSection;