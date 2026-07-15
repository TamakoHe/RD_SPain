import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "荣誉与数据｜Rodri", description: "罗德里的俱乐部、国家队与推进数据。" };
export default function HonoursPage() { return <SitePage page="honours" />; }
