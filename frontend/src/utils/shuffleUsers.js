export const shuffleUsers = (users) => {

    // copy array users
    const shuffled = [...users];

    // loop from last to first user
    for (let i = shuffled.length - 1; i > 0; i--) {
        // choose randomly index from the rest user
        const j = Math.floor(Math.random() * (i + 1));

        // switch current user with random user
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled;
}