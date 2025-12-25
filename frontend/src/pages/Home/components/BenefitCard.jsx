import PropTypes from "prop-types"

import { CheckListIcon } from "@components/Decorations"

const BenefitCard = ({ title = '', description = '' }) => {
    return (
        <li className="group/item even:translate-x-12 rotate-5 even:-rotate-5">
            <div className=" p-3 bg-background-card border-[1.5px] border-gray-900 rounded-xl select-none  duration-100 hover:border-gray-800">
                <CheckListIcon />
                <span className="font-medium text-foreground">{title} : </span>
                {description}
            </div>
        </li>
    )
}

BenefitCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired
}

export default BenefitCard