export function json(data: unknown, status = 200) {
	return Response.json(data, {
		status,
		headers: { "Cache-Control": "private, no-store" },
	});
}

export function failure(error: string, status: number) {
	return json({ error }, status);
}

export async function body(request: Request) {
	if (
		request.headers.get("content-type")?.split(";")[0] !== "application/json" ||
		request.headers.get("sec-fetch-site") === "cross-site" ||
		Number(request.headers.get("content-length")) > 4096
	)
		return null;
	const reader = request.body?.getReader();
	if (!reader) return null;
	const decoder = new TextDecoder();
	let bytes = 0;
	let data = "";
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			bytes += value.byteLength;
			if (bytes > 4096) {
				await reader.cancel();
				return null;
			}
			data += decoder.decode(value, { stream: true });
		}
		const parsed = JSON.parse(data + decoder.decode());
		return parsed && typeof parsed === "object" && !Array.isArray(parsed)
			? parsed
			: null;
	} catch {
		return null;
	}
}
