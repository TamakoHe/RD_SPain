import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "球员档案｜Rodri", description: "认识罗德里的位置、能力与比赛语言。" };
export default function ProfilePage() { return <SitePage page="profile" />; }
