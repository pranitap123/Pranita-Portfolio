"use server"
import prisma from "@/lib/prisma"
import { Project, Technology } from "@prisma/client"

// Define a type that includes the relation
export type ProjectWithTech = Project & {
  technologies: Technology[]
}

export async function getFeaturedProjects(): Promise<ProjectWithTech[]> {
  try {
    const projects = await prisma.project.findMany({
      where: { featured: true },
      include: { technologies: true },
      orderBy: { createdAt: 'desc' }
    })
    return projects as ProjectWithTech[]
  } catch (error) {
    console.error("Database Error:", error)
    return []
  }
}