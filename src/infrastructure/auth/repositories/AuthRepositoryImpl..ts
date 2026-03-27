import { RegisterData } from "@/domain/auth/dto";
import { AuthRepository } from "@/domain/auth/repositories/AuthRepository";
import { registerOperation } from "../operations/register.operation";
/* 
export class AuthRepositoryImpl implements AuthRepository {
    constructor(private client: any){}

    async register(data: RegisterData){
        const result = await registerOperation(this.client, {createUserInput: data})
    }
} */