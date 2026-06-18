import { usersList } from "../../mock/list"

const getUser = (args: { id: string }): User | undefined => {
    return usersList.find(user => user.id === parseInt(args.id, 10))
}

const getUsers = (): User[] => {
    return usersList
}

const createUser = (args: { input: UserInput }): User => {
    const user = {
        id: usersList.length + 1,
        ...args.input
    }

    usersList.push(user)

    return user
}

const updateUser = (args: { user: User }): User => {
    const index = usersList.findIndex(user => user.id === args.user.id)

    const targetUser = usersList[index]

    if (targetUser) {
        usersList[index] = args.user
    }

    return targetUser

}

export const root = {
    getUser,
    getUsers,
    createUser,
    updateUser
}