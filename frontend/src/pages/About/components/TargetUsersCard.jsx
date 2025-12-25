import { targetUsers } from "@constants/targetUsers"

const TargetUsersCard = () => {
    return (
        <div className='bg-background/30 border-2 border-border-card p-6 rounded-3xl backdrop-blur-sm'>
            <h2 className="text-xl font-semibold">Who is it for?</h2>
            <hr className='my-4 opacity-40' />
            <p className="mb-4">Reavel Post is perfect for anyone who wants to share ideas quickly and clearly:</p>

            <ul className="list-disc list-inside mb-4 space-y-2 text-foreground/70">
                {targetUsers.map((user, i) => (
                    <li className='leading-relaxed'><strong className='text-foreground'>{user.label}</strong> – {user.text}</li>
                ))}
            </ul>
        </div>
    )
}

export default TargetUsersCard
