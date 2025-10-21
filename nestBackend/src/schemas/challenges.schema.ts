import { Prop, Schema } from "@nestjs/mongoose";
import { User } from "./user.schema";
import mongoose from "mongoose";

@Schema()
export class Challenges{
    @Prop()
    id: number;

    @Prop()
    creatorId: string;

    @Prop()
    challengeName: string;

    @Prop({type: [{type: mongoose.Schema.Types.ObjectId, ref: "User" }]})
    participants: User[];

    @Prop()
    startDate: Date;

    @Prop()
    endDate: Date;

    @Prop({default : false})
    isPublic: boolean;



}