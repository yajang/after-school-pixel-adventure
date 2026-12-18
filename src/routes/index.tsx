import { createFileRoute } from "@tanstack/react-router";
import SchoolEscape from "@/game/SchoolEscape";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "학교 대탈출" },
    { name: "description", content: "교실에서 옥상까지, 교복 입은 학생과 함께하는 귀여운 픽셀 플랫포머 게임." },
    { property: "og:title", content: "학교 대탈출" },
    { property: "og:description", content: "교실에서 옥상까지, 세 스테이지를 통과하는 픽셀 모험 게임." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SchoolEscape,
});
