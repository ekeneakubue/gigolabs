import { NextRequest, NextResponse } from "next/server";
import prisma from "@/app/_lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function GET() {
    try {
        // @ts-ignore - Check if 'cv' or 'cV' exists
        const model = prisma.cv || prisma.cV;
        if (!model) throw new Error("CV model not found in Prisma client");

        const cv = await model.findFirst({
            where: { isActive: true },
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(cv);
    } catch (error: any) {
        console.error("GET /api/cv Error:", error);
        return NextResponse.json({ error: error.message || "Failed to fetch CV" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        console.log("[CV API] Received POST request");
        const formData = await req.formData();
        const file = formData.get("file") as File | null;
        const version = formData.get("version") as string || "1.0";

        if (!file) {
            console.error("[CV API] Error: No file found in FormData");
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        console.log(`[CV API] Processing file: ${file.name} (${file.size} bytes)`);
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadDir = path.join(process.cwd(), "public", "uploads");
        console.log(`[CV API] Target directory: ${uploadDir}`);

        try {
            await mkdir(uploadDir, { recursive: true });
            console.log("[CV API] Directory ensured");
        } catch (dirError: any) {
            console.error("[CV API] Directory Error:", dirError.message);
            throw new Error(`Failed to create directory: ${dirError.message}`);
        }

        const filename = `cv-${Date.now()}.pdf`;
        const filepath = path.join(uploadDir, filename);
        console.log(`[CV API] Writing file to: ${filepath}`);

        try {
            await writeFile(filepath, buffer);
            console.log("[CV API] File system write successful");
        } catch (writeError: any) {
            console.error("[CV API] Write Error:", writeError.message);
            throw new Error(`Failed to write file to disk: ${writeError.message}`);
        }

        const fileUrl = `/uploads/${filename}`;

        // Update database
        console.log("[CV API] Updating database records...");
        const model = (prisma as any).cV || (prisma as any).cv;
        if (!model) {
            console.error("[CV API] Error: Prisma model 'cV' not found");
            throw new Error("CV model not found in Prisma client");
        }

        try {
            await model.updateMany({
                where: { isActive: true },
                data: { isActive: false },
            });
            console.log("[CV API] Deactivated old CVs");

            const newCV = await model.create({
                data: {
                    fileUrl,
                    version,
                    isActive: true,
                },
            });
            console.log("[CV API] Created new CV record in DB");

            return NextResponse.json(newCV);
        } catch (dbError: any) {
            console.error("[CV API] Database Error:", dbError.message);
            throw new Error(`Database sync failed: ${dbError.message}`);
        }
    } catch (error: any) {
        console.error("[CV API] Fatal POST Error:", error);
        return NextResponse.json({
            error: error.message || "Internal Server Error",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        }, { status: 500 });
    }
}
