import { expect, it } from "vitest";
import { feedEntries, tagsOf } from "../src/shared/utils/feedEntries";
import type { TextPost, Video } from "../src/shared/types";

it("tisse un post après trois vidéos", testWeave);
it("garde les posts restants à la fin", testLeftover);
it("extrait les tags uniques du texte", testTags);

function testTags() {
  expect(tagsOf("Pose #menuiserie et #bois, encore #bois !")).toEqual(["menuiserie", "bois"]);
}

function testWeave() {
  const entries = feedEntries(videos(4), posts(2));
  expect(entries.map(kindOf)).toEqual(["video", "video", "video", "post", "video", "post"]);
}

function testLeftover() {
  const entries = feedEntries(videos(1), posts(3));
  expect(entries.filter((entry) => entry.kind === "post")).toHaveLength(3);
}

function kindOf(entry: { kind: string }) {
  return entry.kind;
}

function videos(count: number): Video[] {
  return Array.from({ length: count }, (_value, index) => ({ id: `v${index}` }) as Video);
}

function posts(count: number): TextPost[] {
  return Array.from({ length: count }, (_value, index) => ({ id: `p${index}` }) as TextPost);
}
