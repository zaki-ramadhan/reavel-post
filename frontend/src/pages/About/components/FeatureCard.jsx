import { features } from "@constants/features"

const FeatureCard = () => {
    return (
        <div className='bg-background/30 border-2 border-border-card p-6 rounded-3xl backdrop-blur-sm'>
            <h2 className="text-xl font-semibold">Key Features</h2>
            <hr className='my-4 opacity-40' />
            <ul className="list-disc list-inside mb-4 space-y-2 text-foreground/70">
                {features.map((feature, i) => (
                    <li key={i} className='leading-relaxed'>
                        <strong className='text-foreground'>{feature.label}</strong> – {feature.text}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default FeatureCard
