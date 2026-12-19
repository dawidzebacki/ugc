import type { Brand } from "@/lib/content/schemas";
import { brands } from "../../content/brands.ts";
import { brandsExample } from "../../content/brands.example.ts";

/** Brand pages to generate. The fictional example brand exists outside production only. */
export const brandPages: Brand[] =
  process.env.SITE_ENV === "production"
    ? brands
    : [...brands, ...brandsExample];
