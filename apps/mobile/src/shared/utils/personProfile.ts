import type { Person, Video } from "../types";

export function personPath(name: string): string {
  return "/person/" + encodeURIComponent(name);
}

export function personVideos(videos: Video[], author: string): Video[] {
  return videos.filter((video) => video.author === author);
}

export function personPlace(person: Person | null, videos: Video[]): string {
  if (person) return person.trade + ", " + person.city;
  const video = videos[0];
  return video ? video.trade + ", " + video.city : "";
}
