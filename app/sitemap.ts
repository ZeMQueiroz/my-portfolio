import type { MetadataRoute } from "next";
import {projects} from "@/components/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["","/studio","/contact",...projects.map(p=>p.path)].map(path=>({url:"https://www.quietstacklabs.com"+path,priority:path?0.8:1}));
}
