// src/fakeDb.ts

// A simple in-memory store
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

let posts: Post[] = [
  { id: 1, title: "Initial Post 1", body: "This is the body of initial post 1.", userId: 1 },
  { id: 2, title: "Initial Post 2", body: "This is the body of initial post 2.", userId: 1 },
  { id: 3, title: "Initial Post 3", body: "This is the body of initial post 3.", userId: 2 },
];

// To simulate network latency
const simulateNetworkLatency = (ms = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// --- CRUD Operations ---

// Read (Get all posts)
export async function getAllPosts(): Promise<Post[]> {
  await simulateNetworkLatency();
  console.log("Fake DB: Fetched all posts.");
  return [...posts]; // Return a copy to prevent direct modification
}

// Read (Get a single post by ID)
export async function getPostById(id: number): Promise<Post | undefined> {
  await simulateNetworkLatency();
  console.log(`Fake DB: Fetched post with ID: ${id}`);
  return posts.find((post) => post.id === id);
}

// Create (Add a new post)
export async function createPost(newPostData: Omit<Post, 'id' | 'userId'>): Promise<Post> {
  await simulateNetworkLatency();
  const newId = Math.max(...posts.map((p) => p.id), 0) + 1;
  const newPost: Post = {
    id: newId,
    userId: 1, // Default userId for new posts
    ...newPostData,
  };
  posts.push(newPost);
  console.log("Fake DB: Created new post:", newPost);
  return { ...newPost }; // Return a copy
}

// Update (Modify an existing post)
export async function updatePost(id: number, updatedFields: Partial<Omit<Post, 'id'>>): Promise<Post | undefined> {
  await simulateNetworkLatency();
  console.log('garg',id, updatedFields);
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) {
    console.log(`Fake DB: Post with ID ${id} not found for update.`);
    return undefined;
  }
  const updatedPost = { ...posts[index], ...updatedFields };
  posts[index] = updatedPost;
  console.log(`Fake DB: Updated post with ID ${id}:`, updatedPost);
  return { ...updatedPost }; // Return a copy
}

// Delete (Remove a post)
export async function deletePost(id: number): Promise<boolean> {
  await simulateNetworkLatency();
  const initialLength = posts.length;
  posts = posts.filter((post) => post.id !== id);
  const deleted = posts.length < initialLength;
  if (deleted) {
    console.log(`Fake DB: Deleted post with ID: ${id}`);
  } else {
    console.log(`Fake DB: Post with ID ${id} not found for deletion.`);
  }
  return deleted;
}

// Optionally, export the 'posts' array for debugging or initial seeding
// export { posts };