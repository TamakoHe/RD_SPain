import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "关键时刻｜Rodri", description: "回顾罗德里的欧冠、欧洲杯、金球奖与世界杯时刻。" };
export default function MomentsPage() { return <SitePage page="moments" />; }
