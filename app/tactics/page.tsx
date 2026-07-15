import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "战术实验室｜Rodri", description: "通过交互示意理解罗德里的防守站位、出球与推进。" };
export default function TacticsPage() { return <SitePage page="tactics" />; }
