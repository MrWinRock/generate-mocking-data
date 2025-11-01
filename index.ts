import { MongoClient, ObjectId } from "mongodb";
import { faker } from "@faker-js/faker";

const uri = process.env.MONGODB_URI || "";
const client = new MongoClient(uri);

if (!uri) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env");
}

async function seed() {
    await client.connect();
    const db = client.db("mocking_db");

    const users: Array<{ _id: ObjectId; username: string; email: string; password: string; createdAt: Date }> = Array.from({ length: 100 }, () => ({
        _id: new ObjectId(faker.database.mongodbObjectId()),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password({ length: 12 }),
        createdAt: faker.date.past(),
    }));

    const posts: Array<{ _id: ObjectId; userId: ObjectId; title: string; content: string; likes: number; createdAt: Date }> = Array.from({ length: 500 }, () => {
        const user = faker.helpers.arrayElement(users);
        return {
            _id: new ObjectId(faker.database.mongodbObjectId()),
            userId: user._id,
            title: faker.lorem.sentence(),
            content: faker.lorem.paragraphs(2),
            likes: faker.number.int({ min: 0, max: 50 }),
            createdAt: faker.date.recent({ days: 200 }),
        };
    });

    const comments: Array<{ _id: ObjectId; postId: ObjectId; userId: ObjectId; content: string; createdAt: Date }> = Array.from({ length: 1500 }, () => {
        const user = faker.helpers.arrayElement(users);
        const post = faker.helpers.arrayElement(posts);
        return {
            _id: new ObjectId(faker.database.mongodbObjectId()),
            postId: post._id,
            userId: user._id,
            content: faker.lorem.sentence(),
            createdAt: faker.date.recent({ days: 100 }),
        };
    });

    await db.collection("users").insertMany(users);
    await db.collection("posts").insertMany(posts);
    await db.collection("comments").insertMany(comments);

    console.log("✅ Database seeded successfully");
    await client.close();
}

seed();
