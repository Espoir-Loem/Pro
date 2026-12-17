import type { TextPost, Video } from "../types";

function postIdentity(post: TextPost, author: string) {
  return { id: post.id, author, initials: "", trade: "", city: "" };
}

function postText(post: TextPost) {
  return { caption: post.body, duration: "", publishedAt: post.publishedAt };
}

/** Video-shaped adapter so a post can use the video comment sheet. */
export function postAsVideo(post: TextPost, author: string): Video {
  const shared = { likes: post.likes, comments: post.comments, poster: "", posterDeep: "" };
  return { ...postIdentity(post, author), ...postText(post), ...shared };
}
