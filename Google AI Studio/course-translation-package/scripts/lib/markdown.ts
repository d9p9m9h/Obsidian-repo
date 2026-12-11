import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { parse as parseYaml } from 'yaml';
import type { Root } from 'mdast';

export function splitFrontmatter(text: string): {
	fm: Record<string, unknown> | null;
	hasFrontmatter: boolean;
	body: string;
} {
	const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
	if (!m) return { fm: null, hasFrontmatter: false, body: text };
	let fm: Record<string, unknown> | null = null;
	try {
		fm = (parseYaml(m[1]) as Record<string, unknown>) ?? {};
	} catch {
		fm = null;
	}
	return { fm, hasFrontmatter: true, body: text.slice(m[0].length) };
}

export function parseMarkdown(text: string) {
	const { fm, hasFrontmatter, body } = splitFrontmatter(text);
	const tree = unified().use(remarkParse).use(remarkGfm).parse(body) as Root;
	return { fm, hasFrontmatter, body, tree };
}

/** If the entire markdown body is wrapped in a single ```markdown or ```md fence, unwrap it. */
export function unwrapOuterMarkdownFence(body: string): { text: string; unwrapped: boolean } {
	const tree = unified().use(remarkParse).use(remarkGfm).parse(body) as Root;
	const first = tree.children[0];
	if (tree.children.length === 1 && first?.type === 'code' && /^(markdown|md)$/i.test(first.lang ?? '')) {
		return { text: first.value.trim() + '\n', unwrapped: true };
	}
	return { text: body, unwrapped: false };
}
