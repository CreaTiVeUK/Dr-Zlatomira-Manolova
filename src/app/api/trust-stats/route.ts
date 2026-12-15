import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { decodeHtmlEntities } from '@/lib/html-entities';

export async function GET() {
    try {
        const [stats, reviews] = await Promise.all([
            prisma.superdocStat.findUnique({ where: { id: 'singleton' } }),
            prisma.superdocReview.findMany({
                where: { isPublished: true },
                orderBy: { createdAt: 'desc' },
                take: 10
            })
        ]);

        const body = {
            rating: stats?.rating || "5.0/5",
            reviewsCount: stats?.reviewsCount || "14",
            // Rows scraped before the scraper decoded entities still hold
            // "&lt;3" etc. Decoding is idempotent on already-clean text.
            testimonials: reviews.map(r => ({
                textEn: decodeHtmlEntities(r.textEn),
                textBg: decodeHtmlEntities(r.textBg),
                authorEn: r.authorEn,
                authorBg: r.authorBg
            }))
        };

        return NextResponse.json(body, {
            headers: {
                // Serve cached response for 5 min; CDN may cache for up to 1 hour
                "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=300",
            },
        });
    } catch {
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}
