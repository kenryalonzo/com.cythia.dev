import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
export async function checkA11y(page: Page) {
	const { violations } = await new AxeBuilder({ page })
		.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
		.analyze();
	expect(
		violations.map(({ id, nodes }) => ({
			id,
			nodes: nodes.map((node) => [node.target, node.failureSummary]),
		})),
	).toEqual([]);
}
