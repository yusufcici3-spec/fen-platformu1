import type { Metadata } from "next";
import { OnlineExam } from "./OnlineExam";

export const metadata: Metadata = { title: "Online Deneme" };

export default function OnlineExamPage() {
  return <OnlineExam slug="deneme-1" />;
}
