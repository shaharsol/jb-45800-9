import { Sequelize } from "sequelize-typescript";
import config from 'config'
import User from "../../models/User.js";
import Post from "../../models/Post.js";
import Comment from "../../models/Comment.js";
import Follow from "../../models/Follow.js";

const sequelize = new Sequelize({
    dialect: 'mysql',
    models: [ User, Post, Comment, Follow ],
    logging: console.log,
    dialectOptions: {
        allowPublicKeyRetrieval: true,
    },
    // this is tedious:
    // username: config.get<string>('db.username'),
    // password: config.get<string>('db.password'),
    // host: config.get<string>('db.host'),
    // port: config.get<number>('db.port'),
    // database: config.get<string>('db.database')
    // this is clearer and shorter:
    ...config.get('db')
})

export default sequelize