"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { store } from "./store"

export async function createLink(data: FormData): Promise<string | null> {
  const alias = data.get("slug") ?? ""
  const campaing = data.get("campaing")?.toString() ?? ""
  const url = data.get("url")
  if (typeof alias !== "string") return "Use up to 48 letters, digits, underscores or hyphens."
  const error = store().create(alias, typeof url === "string" ? url : "", campaing)
  if (error === null) revalidatePath("/")
  return error
}

export async function convert(data: FormData): Promise<never> {
  const visit = data.get("visit")
  const counted = store().convert(typeof visit === "string" ? visit : "")
  redirect(counted ? "/demo?result=counted" : "/demo?result=invalid")
}
