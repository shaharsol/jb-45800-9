import { AllowNull, BelongsToMany, Column, DataType, Default, HasMany, Index, Model, PrimaryKey, Table } from "sequelize-typescript";
import Post from "./Post.js";
import Comment from './Comment.js'
import Follow from "./Follow.js";

@Table({
    underscored: true
})
export default class User extends Model{

    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id: string

    @AllowNull(false)
    @Index({ unique: true })
    @Column(DataType.STRING(30))
    username: string

    @AllowNull(false)
    @Column(DataType.STRING(30))
    password: string

    @AllowNull(false)
    @Column(DataType.STRING(30))
    name: string

    @HasMany(() => Post, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })    
    posts: Post[]

    @HasMany(() => Comment, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    comments: Comment[]

    @BelongsToMany(() => User, () => Follow, 'followeeId', 'followerId')
    followers: User[]

    @BelongsToMany(() => User, () => Follow, 'followerId', 'followeeId')
    following: User[]


    // If we used the college database that we used when we learnt SQL schema
    // the M:M relation would have looked much simpler:
    // @BelongsToMany(() => Student, () => Enrollment)
    // students: Student[]

    // @BelongsToMany(() => Course, () => Enrollment)
    // courses: Course[]

}