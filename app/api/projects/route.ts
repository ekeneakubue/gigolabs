import { NextRequest, NextResponse } from "next/server";
import prisma from "@/app/_lib/prisma";

export async function GET() {
    try {
        const projects = await prisma.project.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(projects);
    } catch (error: any) {
        return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Basic validation
        if (!body.title || !body.description) {
            return NextResponse.json({ error: "Title and description are required" }, { status: 400 });
        }

        const project = await prisma.project.create({
            data: {
                title: body.title,
                description: body.description,
                longDescription: body.longDescription || body.description,
                mainImage: body.mainImage || "",
                images: body.images || [],
                tags: body.tags || [],
                stack: body.stack || [],
                liveLink: body.liveLink,
                codeLink: body.codeLink,
                role: body.role || "Developer",
            },
        });

        return NextResponse.json(project);
    } catch (error: any) {
        console.error("[PROJECTS POST] Error:", error);
        return NextResponse.json({ error: error.message || "Failed to create project" }, { status: 500 });
    }
}
