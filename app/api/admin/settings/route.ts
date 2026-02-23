import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_lib/prisma";

export async function GET() {
    try {
        const anyPrisma = prisma as any;
        const model = anyPrisma.settings || anyPrisma.Settings || anyPrisma.setting || anyPrisma.Setting;
        if (!model) {
            console.error("Available Prisma models:", Object.keys(anyPrisma));
            throw new Error("Settings model not found in Prisma client. Available models: " + Object.keys(anyPrisma).join(", "));
        }

        let settings = await model.findUnique({
            where: { id: "global" }
        });

        // If no settings exist yet, return empty object or defaults
        if (!settings) {
            return NextResponse.json({});
        }

        return NextResponse.json(settings);
    } catch (error: any) {
        console.error("[SETTINGS GET] Error:", error);
        return NextResponse.json({
            error: "Failed to fetch settings",
            details: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const anyPrisma = prisma as any;
        const model = anyPrisma.settings || anyPrisma.Settings || anyPrisma.setting || anyPrisma.Setting;

        if (!model) {
            throw new Error("Settings model not found in Prisma client");
        }

        const settings = await model.upsert({
            where: { id: "global" },
            update: {
                fullName: body.fullName,
                jobTitle: body.jobTitle,
                bio: body.bio,
                avatarUrl: body.avatarUrl,
                email: body.email,
                github: body.github,
                linkedin: body.linkedin,
                twitter: body.twitter,
                instagram: body.instagram,
                whatsapp: body.whatsapp,
                enableNotifications: body.enableNotifications,
            },
            create: {
                id: "global",
                fullName: body.fullName,
                jobTitle: body.jobTitle,
                bio: body.bio,
                avatarUrl: body.avatarUrl,
                email: body.email,
                github: body.github,
                linkedin: body.linkedin,
                twitter: body.twitter,
                instagram: body.instagram,
                whatsapp: body.whatsapp,
                enableNotifications: body.enableNotifications ?? true,
            },
        });

        return NextResponse.json(settings);
    } catch (error: any) {
        console.error("[SETTINGS POST] Error:", error);
        return NextResponse.json({
            error: "Failed to save settings",
            details: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        }, { status: 500 });
    }
}
