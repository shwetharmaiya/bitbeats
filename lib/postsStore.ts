import type { Post } from "./types";

const store: {
  posts: Post[];
  idCounter: number;
} = {
  posts: [],
  idCounter: 1
};

export function createPostId() {
  return store.idCounter++;
}

export function addPost(post: Post) {
  store.posts.push(post);
}

export function listPosts() {
  return [...store.posts].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function findPostById(id: number) {
  return store.posts.find(p => p.id === id) ?? null;
}

