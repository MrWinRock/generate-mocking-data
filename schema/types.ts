// Primitive brand for Mongo ObjectId stored as string
export type ObjectIdString = string; // "^[0-9a-fA-F]{24}$"

// Core entities
export interface User {
    _id?: ObjectIdString;
    username: string;
    email: string;
    password: string;
    createdAt: Date;
}

export interface Post {
    _id?: ObjectIdString;
    userId: ObjectIdString;
    title: string;
    content: string;
    likes: number;
    createdAt: Date;
}

export interface Comment {
    _id?: ObjectIdString;
    postId: ObjectIdString;
    userId: ObjectIdString;
    content: string;
    createdAt: Date;
}

// DTOs
export type CreateUserDTO = Omit<User, "_id" | "createdAt">;
export type UpdateUserDTO = Partial<CreateUserDTO>;

export type CreatePostDTO = Omit<Post, "_id" | "createdAt"> & { likes?: number };
export type UpdatePostDTO = Partial<CreatePostDTO>;

export type CreateCommentDTO = Omit<Comment, "_id" | "createdAt">;
export type UpdateCommentDTO = Partial<CreateCommentDTO>;
