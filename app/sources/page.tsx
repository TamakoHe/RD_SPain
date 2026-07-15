import type { Metadata } from "next";
import { SitePage } from "../site";

export const metadata: Metadata = { title: "资料库｜Rodri", description: "Rodri专题站使用的官方资料与数据来源。" };
export default function SourcesPage() { return <SitePage page="sources" />; }
