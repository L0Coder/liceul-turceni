"use client";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

/** Panoul Sanity, în browser. */
export function Panou() {
  return <NextStudio config={config} />;
}
