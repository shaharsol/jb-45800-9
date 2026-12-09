import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import User from "./User.js";

@Table({
    underscored: true
})
export default class Post extends Model {
    
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id: string

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column(DataType.UUID)
    userId: string

    @Column(DataType.STRING)
    title: string

    @Column(DataType.TEXT)
    body: string

    @BelongsTo(() => User)
    user: User
}