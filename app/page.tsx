import type { Metadata } from "next";
import { SitePage } from "./site";

export const metadata: Metadata = {
  title: "Rodri｜掌控比赛的人",
  description: "罗德里·埃尔南德斯的生涯、战术与关键时刻专题站。",
};

export default function Home() {
  return <SitePage page="home" />;
}
