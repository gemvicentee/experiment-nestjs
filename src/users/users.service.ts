import { Injectable } from '@nestjs/common';

export type User = {
    id: number;
    name?: string;
    username: string;
    password: string;
}

@Injectable()
export class UsersService {

    private readonly users = [
        {
            "id": 1,
            "username": "john",
            "password": "changeme"
        },
        {
            "id": 2,
            "username": "anna",
            "password": "guess"
        }
    ];

    async findOneUser(username: string): Promise<User | undefined> {
        return this.users.find(user => user.username === username)

    }


    createUser(user: Omit<User, "id">): User {
        const newUser = {
            id: this.users.length + 1,
            ...user
        }
        this.users.push(newUser)
        return newUser
    }

}
