type User = {
    id: number
    name: string
    email: string
}

type UserInput = Pick<User, "email" | "name">