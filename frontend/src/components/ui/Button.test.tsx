import { describe, expect, it } from "vitest";
import { cn } from "../../lib/utils/cn";
describe("ui utilities",()=>{it("merges utility classes",()=>expect(cn("px-2","px-4")).toContain("px-4"));});
