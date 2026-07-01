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

const updateUser = (args: { id: number, input: UserInput }): User => {
    const index = usersList.findIndex(user => user.id === args.id)
    const targetUser = usersList[index]

    if (targetUser) {
        usersList[index] = { id: args.id, name: args.input.name, email: args.input.email }
    }

    return targetUser

}

const deleteUsers = (): User[] => {
    usersList.length = 0
    return usersList
}

export const root = {
    getUser,
    getUsers,
    createUser,
    updateUser,
    deleteUsers
}