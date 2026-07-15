import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "职业轨迹｜Rodri", description: "从马德里青训到曼城与西班牙的职业时间轴。" };
export default function CareerPage() { return <SitePage page="career" />; }
