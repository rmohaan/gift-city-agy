import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

export async function POST(request: NextRequest) {
    try {
        const data = await request.formData();
        const file: File | null = data.get("file") as unknown as File;

        if (!file) {
            return NextResponse.json({ success: false, message: "No file uploaded" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Define the upload directory at the project root
        const uploadDir = join(process.cwd(), "uploads");

        // Ensure the directory exists
        if (!existsSync(uploadDir)) {
            await mkdir(uploadDir, { recursive: true });
        }

        // Create a unique filename to prevent overwrites
        const timestamp = Date.now();
        const filename = `${timestamp}-${file.name.replace(/\\s+/g, "_")}`;
        const filePath = join(uploadDir, filename);

        // Write the file to the file system
        await writeFile(filePath, buffer);

        return NextResponse.json({
            success: true,
            message: "File uploaded successfully",
            filename,
            path: `/uploads/${filename}`
        });

    } catch (error) {
        console.error("Error uploading file:", error);
        return NextResponse.json({ success: false, message: "Error uploading file" }, { status: 500 });
    }
}
