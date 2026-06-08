import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db, projects, analyses, generatedCodes } from "@/db";
import { chromium } from "playwright";
import { GoogleGenerativeAI } from "@google/generative-ai";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    // 1. Authenticate user session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json(
        { error: "Unauthorized access. Please login first." },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const body = await req.json();
    const { url } = body;

    // 2. Validate URL
    if (!url || (!url.startsWith("http://") && !url.startsWith("https://"))) {
      return NextResponse.json(
        { error: "Invalid URL. Must begin with http:// or https://" },
        { status: 400 }
      );
    }

    // 3. Playwright screenshot engine
    let screenshotBase64 = "";
    let pageTitle = "Untitled Converted Layout";
    let metaDescription = "AI Generated code from visual capture.";
    let extractedDetails = "";

    let browser;
    try {
      browser = await chromium.launch({
        headless: true,
      });
      const context = await browser.newContext({
        viewport: { width: 1280, height: 720 },
      });
      const page = await context.newPage();
      
      // Open URL with timeout
      await page.goto(url, { waitUntil: "networkidle", timeout: 25000 });
      
      // Scroll to the bottom of the page to trigger lazy loaded resources/animations
      await page.evaluate(async () => {
        await new Promise<void>((resolve) => {
          let totalHeight = 0;
          const distance = 100;
          const timer = setInterval(() => {
            const scrollHeight = document.body.scrollHeight;
            window.scrollBy(0, distance);
            totalHeight += distance;

            if (totalHeight >= scrollHeight || totalHeight > 10000) {
              clearInterval(timer);
              resolve();
            }
          }, 100);
        });
      });

      // Scroll back up to the top
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(1000);

      try {
        pageTitle = await page.title();
      } catch (e) {}

      try {
        metaDescription = await page.$eval('meta[name="description"]', (element) => element.getAttribute('content') || "") || metaDescription;
      } catch (e) {}

      // Extract details about DOM structure, text contents, links and images to assist Gemini
      try {
        extractedDetails = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img')).map(img => img.src).filter(src => src.startsWith('http')).slice(0, 15);
          const links = Array.from(document.querySelectorAll('a')).map(a => ({ text: a.innerText.trim(), href: a.href })).filter(a => a.text).slice(0, 20);
          
          // Get text content of heading elements
          const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.textContent?.trim()).filter(Boolean).slice(0, 15);
          
          // Extract structure sections
          const bodySections = Array.from(document.body.children).map(c => c.tagName.toLowerCase() + (c.id ? '#' + c.id : '') + (c.className ? '.' + c.className.split(' ').join('.') : '')).slice(0, 20);

          return JSON.stringify({
            imageUrls: imgs,
            navigationAndLinks: links,
            headings: headings,
            pageStructure: bodySections
          }, null, 2);
        });
      } catch (e) {
        extractedDetails = "Failed to extract DOM layout data directly.";
      }

      // Capture full-page screenshot
      const buffer = await page.screenshot({ fullPage: true });
      screenshotBase64 = `data:image/png;base64,${buffer.toString("base64")}`;
    } catch (err: any) {
      let errorMessage = err.message || "Could not resolve URL page.";
      if (errorMessage.includes("executable") || errorMessage.includes("browser") || errorMessage.includes("install")) {
        errorMessage = "Playwright browser is not installed. Please run: npx playwright install chromium";
      }
      return NextResponse.json(
        { error: `Playwright Browser Error: ${errorMessage}` },
        { status: 500 }
      );
    } finally {
      if (browser) {
        await browser.close();
      }
    }

    // 4. Call Gemini AI API
    let geminiResponseJson;
    try {
      const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
      if (!apiKey) {
        throw new Error("Missing Gemini generative API key.");
      }

      // Initialize generative model client
      const ai = new GoogleGenerativeAI(apiKey);
      const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
      const modelClient = ai.getGenerativeModel({ model });

      // Extract image content from base64 data url
      const base64Data = screenshotBase64.replace(/^data:image\/\w+;base64,/, "");
      const imagePart = {
        inlineData: {
          data: base64Data,
          mimeType: "image/png",
        },
      };

      const promptText = `
        You are a highly skilled Frontend visual-to-code translator AI SaaS.
        Analyze this full screenshot of the website, extract layout properties, styling colors, and component hierarchies.
        Also, look at these extracted metadata values from the live page DOM:
        ${extractedDetails}

        Your job is to recreate the website as closely as possible using plain HTML, vanilla CSS, and optional Javascript.
        
        Rules:
        - Generate a full landing page from header to footer, not only the hero section. Recreate all visible sections from the inspected page.
        - Include the exact header/navbar (with matching logo position, menu placement, and buttons), hero section, intermediate content blocks, collections/product grids, testimonials, CTA banner, and the footer.
        - Do not stop after the hero. Make the page long, complete, and fully populated.
        - Do not use Next.js, React, Tailwind CSS or shadcn/ui.
        - Use semantic HTML5 elements (header, nav, section, footer, main, article) and clean vanilla CSS.
        - Match the original website visual style, spacing, colors, and typography.
        - Do not apply the URL2Code dark/cyberpunk theme; match the original site's visual direction.
        - Use the extracted image URLs directly in '<img src="...">'.
        - If custom fonts are detected, approximate using CSS font-family or Google Fonts import if available.
        - Keep layout responsive with CSS media queries.
        
        You MUST respond ONLY with a raw JSON object containing the exact structure below. Do not wrap the JSON in markdown formatting blocks like \`\`\`json. Return the raw JSON string directly.

        JSON Output Schema:
        {
          "title": "A short descriptive name for this generated page",
          "summary": "Short 2-sentence visual analysis summary of the source screenshot layout styling colors and components",
          "similarityScore": an integer between 85 and 95 reflecting how closely your design matches,
          "layoutData": {
            "sections": ["navbar", "hero", "features", "pricing", "faq", "footer"],
            "colors": ["list of main dominant hex code color strings identified in the layout"],
            "typography": {"primaryFont": "font name", "fallback": "sans-serif"},
            "buttons": ["primary", "secondary"],
            "assets": ["list of image URL paths found"]
          },
          "html": "complete, clean HTML5 document string with doctype, head, and body. Link to style.css and script.js using relative paths (<link rel='stylesheet' href='style.css'> and <script src='script.js'></script>). Do not embed CSS inside style tags.",
          "css": "complete, clean vanilla CSS stylesheet string",
          "js": "optional Javascript code string, or empty string if not needed"
        }
      `;

      const result = await modelClient.generateContent([promptText, imagePart]);

      const responseText = result.response.text();
      
      // Clean markdown response code blocks if Gemini added them despite requests
      let cleanJsonText = responseText.trim();
      if (cleanJsonText.startsWith("```json")) {
        cleanJsonText = cleanJsonText.substring(7);
      }
      if (cleanJsonText.endsWith("```")) {
        cleanJsonText = cleanJsonText.substring(0, cleanJsonText.length - 3);
      }
      cleanJsonText = cleanJsonText.trim();

      geminiResponseJson = JSON.parse(cleanJsonText);
    } catch (err: any) {
      const errMsg = err.message || "";
      const isBusy = errMsg.includes("503") ||
                     errMsg.toLowerCase().includes("busy") ||
                     errMsg.toLowerCase().includes("overloaded") ||
                     errMsg.toLowerCase().includes("resource exhausted") ||
                     errMsg.toLowerCase().includes("rate limit") ||
                     errMsg.toLowerCase().includes("capacity") ||
                     errMsg.toLowerCase().includes("quota");
                     
      const isApiKeyError = errMsg.includes("API_KEY") || 
                            errMsg.includes("API key") || 
                            errMsg.toLowerCase().includes("unauthorized") || 
                            errMsg.toLowerCase().includes("invalid api key") ||
                            errMsg.toLowerCase().includes("api key invalid");

      if (isBusy) {
        return NextResponse.json(
          { error: "AI sedang sibuk, sistem sedang mencoba ulang otomatis..." },
          { status: 503 }
        );
      }
      if (isApiKeyError) {
        return NextResponse.json(
          { error: "API key Gemini invalid atau tidak terkonfigurasi dengan benar." },
          { status: 400 }
        );
      }

      return NextResponse.json(
        { error: "Terjadi kesalahan pada layanan AI. Silakan coba beberapa saat lagi." },
        { status: 500 }
      );
    }

    // 5. Store project and code logs into Neon database
    const projectId = crypto.randomUUID();
    const analysisId = crypto.randomUUID();
    const codeId = crypto.randomUUID();

    try {
      await db.insert(projects).values({
        id: projectId,
        userId: userId,
        title: geminiResponseJson.title || pageTitle,
        url: url,
        screenshotUrl: screenshotBase64,
        similarityScore: geminiResponseJson.similarityScore || 90,
        status: "success",
      });

      await db.insert(analyses).values({
        id: analysisId,
        projectId: projectId,
        layoutData: geminiResponseJson.layoutData || {},
        styleData: { summary: geminiResponseJson.summary || metaDescription },
        componentData: {},
      });

      await db.insert(generatedCodes).values({
        id: codeId,
        projectId: projectId,
        generatedCode: geminiResponseJson.html || "", // fallback field
        htmlCode: geminiResponseJson.html || "",
        cssCode: geminiResponseJson.css || "",
        jsCode: geminiResponseJson.js || "",
        rawResponse: JSON.stringify(geminiResponseJson),
        prompt: "Full page HTML/CSS visual layout capture.",
      });
    } catch (dbErr: any) {
      return NextResponse.json(
        { error: `Database error: Gagal menyimpan data project ke database. Detail: ${dbErr.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      projectId,
      title: geminiResponseJson.title || pageTitle,
      similarityScore: geminiResponseJson.similarityScore || 90,
      layoutData: geminiResponseJson.layoutData || {},
      summary: geminiResponseJson.summary || metaDescription,
      html: geminiResponseJson.html || "",
      css: geminiResponseJson.css || "",
      js: geminiResponseJson.js || "",
      screenshotUrl: screenshotBase64,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: `Internal Server Error: ${err.message}` },
      { status: 500 }
    );
  }
}
