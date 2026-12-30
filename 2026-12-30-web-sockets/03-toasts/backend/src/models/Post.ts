import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, HasMany, Min, Model, PrimaryKey, Table } from "sequelize-typescript";
import User from "./User.js";
import Comment from "./Comment.js";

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

    @Min(10) // adding validation in the database level
    @Column(DataType.STRING)
    title: string

    @AllowNull(false)
    @Column(DataType.TEXT)
    body: string

    @Column(DataType.STRING)
    imageUrl: string

    @BelongsTo(() => User)
    user: User

    @HasMany(() => Comment, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    comments: Comment[]
}