import { NextRequest, NextResponse } from "next/server";
import prisma from "@/app/_lib/prisma";

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await req.json();

        console.log(`[PATCH] Updating project ${id}`, body);

        const updatedProject = await prisma.project.update({
            where: { id },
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

        return NextResponse.json(updatedProject);
    } catch (error: any) {
        console.error("[PROJECT_PATCH] Critical Error:", error);
        return NextResponse.json({
            error: "Failed to update project",
            details: error.message
        }, { status: 500 });
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await prisma.project.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Project deleted successfully" });
    } catch (error: any) {
        console.error("[PROJECT_DELETE] Error:", error);
        return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
    }
}
