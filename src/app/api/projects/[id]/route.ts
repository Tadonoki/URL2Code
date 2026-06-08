import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db, projects, analyses, generatedCodes } from "@/db";
import { eq, and } from "drizzle-orm";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Retrieve project matching user scope
    const projectList = await db
      .select()
      .from(projects)
      .where(and(eq(projects.id, id), eq(projects.userId, userId)))
      .limit(1);

    if (projectList.length === 0) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const project = projectList[0];

    // Retrieve layout metrics analysis
    const analysisList = await db
      .select()
      .from(analyses)
      .where(eq(analyses.projectId, id))
      .limit(1);

    // Retrieve generated code
    const codesList = await db
      .select()
      .from(generatedCodes)
      .where(eq(generatedCodes.projectId, id))
      .limit(1);

    return NextResponse.json({
      id: project.id,
      title: project.title,
      url: project.url,
      screenshotUrl: project.screenshotUrl,
      similarityScore: project.similarityScore,
      status: project.status,
      date: project.createdAt,
      analysis: analysisList[0] || null,
      code: codesList[0] || null,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: `Internal Server Error: ${err.message}` },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Delete project matching user scope (cascades automatically to analyses and codes)
    const result = await db
      .delete(projects)
      .where(and(eq(projects.id, id), eq(projects.userId, userId)));

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: `Internal Server Error: ${err.message}` },
      { status: 500 }
    );
  }
}
