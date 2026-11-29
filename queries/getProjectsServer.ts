import { Project } from "@/interfaces";

// Server-only: do not import from Client Components.

/**
 * Server-side fetch of published projects (sitemap, metadata, 404 check).
 * Returns null when the API is unreachable so callers can degrade gracefully
 * instead of answering 404 for pages that do exist.
 */
export const getProjectsServer = async (): Promise<Project[] | null> => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
    if (!apiUrl) return null;

    try {
        const res = await fetch(`${apiUrl}/portfolio_api/projects`, {
            headers: { Accept: "application/json" },
            next: { revalidate: 600 },
            signal: AbortSignal.timeout(10_000),
        });

        if (!res.ok) return null;

        const data = await res.json();
        const list: Project[] = Array.isArray(data) ? data : data?.data;

        if (!Array.isArray(list)) return null;

        return list.filter((p) => p.is_published !== false);
    } catch {
        return null;
    }
};

export const getProjectBySlug = async (slug: string) => {
    const projects = await getProjectsServer();
    if (!projects) return { project: null, apiAvailable: false };

    return {
        project: projects.find((p) => p.slug === slug) ?? null,
        apiAvailable: true,
    };
};
