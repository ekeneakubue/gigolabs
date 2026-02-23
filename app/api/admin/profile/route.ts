import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_lib/prisma";
import bcrypt from "bcrypt";

export async function GET() {
    try {
        const admin = await prisma.admin.findFirst({
            select: {
                username: true,
            }
        });
        return NextResponse.json(admin);
    } catch (error: any) {
        console.error("[ADMIN PROFILE GET] Error:", error);
        return NextResponse.json({ error: "Failed to fetch admin profile" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const { username, password } = await req.formData().then(fd => Object.fromEntries(fd));

        if (!username || !password) {
            return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password as string, 10);

        const existingAdmin = await prisma.admin.findFirst();

        if (existingAdmin) {
            await prisma.admin.update({
                where: { id: existingAdmin.id },
                data: {
                    username: username as string,
                    password: hashedPassword,
                },
            });
        } else {
            await prisma.admin.create({
                data: {
                    username: username as string,
                    password: hashedPassword,
                },
            });
        }

        return NextResponse.json({ message: "Credentials synchronized successfully" });
    } catch (error: any) {
        console.error("[ADMIN PROFILE POST] Error:", error);
        return NextResponse.json({ error: error.message || "Failed to sync credentials" }, { status: 500 });
    }
}
