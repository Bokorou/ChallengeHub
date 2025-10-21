import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Challenges } from "./challenges.schema";
import { HydratedDocument } from "mongoose";

export type UserDocument= HydratedDocument<User>

@Schema()
export class User{
    @Prop()
    fullName: string;

    @Prop({required: true, unique:true })
    username: string;

    @Prop()
    email: string;

    @Prop()
    password: string;

    @Prop()
    challenges: Challenges[];

    @Prop({default: false})
    isCreator: boolean

}

export const UserSchema = SchemaFactory.createForClass(User);