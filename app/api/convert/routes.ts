import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import path from "path"
import fs from "fs/promises"
import { convertImage } from "@/lib/images"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fileId, outputFormat } = body

    if (!fileId || !outputFormat) {
      return NextResponse.json({ error: "Missing fileId or outputFormat" }, { status: 400 })
    }

    const file = await prisma.file.findUnique({
      where: { id: fileId }
    })

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 })
    }

    const outputDir = path.join(process.cwd(), "converted")
    await fs.mkdir(outputDir, { recursive: true })

    const outputFileName = `${Date.now()}-${outputFormat}`
    const outputPath = path.join(outputDir, outputFileName)

    const conversion = await prisma.conversion.create({
      data: {
        userId: file.userId,
        fileId: file.id,
        outputFormat,
        status: "processing"
      }
    });

    await convertImage(file.path, outputPath, outputFormat);

    const updatedConversion = await prisma.conversion.update({
      where: { id: conversion.id },
      data: {
        status: "completed",
        outputPath
      }
    })

    return NextResponse.json({ message: "Image converted successfully", conversion: updatedConversion })

  } catch (error) {
    console.error("Error converting image:", error)
    return NextResponse.json({ error: "Failed to convert image" }, { status: 500 })
  }
}
