import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
// Simple local sonnet generator: English/Shakespearean style, 14 lines, iambic-ish meter
function generateSonnet(topic, seed = undefined) {
    const random = mulberry32(typeof seed === "number" ? seed : xorshift32(Date.now()));
    const rhymeSchemes = [
        ["A", "B", "A", "B", "C", "D", "C", "D", "E", "F", "E", "F", "G", "G"], // Shakespearean
        ["A", "B", "B", "A", "A", "B", "B", "A", "C", "D", "C", "D", "C", "D"], // Petrarchan-ish
    ];
    const scheme = rhymeSchemes[Math.floor(random() * rhymeSchemes.length)];
    const syllablesTargets = [9, 10, 10, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10];
    const rhymes = {};
    const lines = [];
    const endRhymePools = buildRhymePools(topic);
    for (let i = 0; i < 14; i++) {
        const rhymeKey = scheme[i];
        if (!rhymes[rhymeKey]) {
            rhymes[rhymeKey] = endRhymePools[rhymeKey] ?? endRhymePools["A"];
        }
        const endWord = sample(rhymes[rhymeKey], random);
        const line = craftLine(topic, endWord, syllablesTargets[i], random);
        lines.push(capitalize(line));
    }
    return lines.join("\n");
}
function craftLine(topic, endWord, targetSyllables, random) {
    const wordBanks = buildWordBanks(topic);
    const tokens = [];
    let syllables = 0;
    const maxTries = 40;
    for (let t = 0; t < maxTries && syllables < targetSyllables - 1; t++) {
        const pool = random() < 0.15 ? wordBanks.epithet : random() < 0.5 ? wordBanks.common : wordBanks.abstract;
        const word = pool[Math.floor(random() * pool.length)];
        const s = approxSyllables(word);
        if (s + syllables <= targetSyllables - 1) {
            tokens.push(word);
            syllables += s;
        }
    }
    tokens.push(endWord);
    return tokens.join(" ");
}
function buildWordBanks(topic) {
    const lower = topic.toLowerCase();
    const topicWords = lower.split(/[^a-zA-Z]+/).filter(Boolean);
    const flavored = [
        ...topicWords,
        `${lower}`,
        `${lower}’s`,
        `of ${lower}`,
    ];
    return {
        common: [
            "the", "and", "in", "with", "through", "beyond", "under", "over", "from", "to", "by", "for", "upon", "amid", "within",
            ...flavored,
            "soft", "golden", "silver", "quiet", "tender", "gentle", "restless", "ancient", "mortal", "fleeting", "murmuring", "wandering",
            "moonlit", "sunlit", "starlit", "shadowed", "hallowed", "wistful", "fervent", "lonely", "brimming", "hidden", "humble", "radiant"
        ],
        abstract: [
            "time", "memory", "longing", "mercy", "virtue", "fortune", "grace", "desire", "silence", "wonder", "beauty", "truth", "honor",
            "valor", "love", "sorrow", "purpose", "meaning", "dream", "spirit", "breath", "ashes", "ember", "echo", "harbor", "harvest",
        ],
        epithet: [
            "fair", "sweet", "brave", "dear", "true", "bold", "proud", "noble", "gentle", "pure", "wise", "calm", "kind", "just"
        ]
    };
}
function buildRhymePools(topic) {
    const base = ["light", "night", "flight", "bright", "sight", "height", "might", "delight", "rite", "white", "write", "kite"];
    const o = ["fall", "call", "all", "thrall", "pall", "hall", "stall", "install"];
    const a = ["day", "say", "play", "way", "array", "sway", "delay", "convey"];
    const e = ["sea", "be", "free", "glee", "decree", "agree", "key", "plea"];
    const topicTail = topic.toLowerCase().slice(-3);
    const topical = topicTail ? [topicTail, `${topicTail}e`, `${topicTail}y`] : [];
    return {
        A: [...base, ...topical],
        B: [...a, ...topical],
        C: [...o, ...topical],
        D: [...e, ...topical],
        E: ["fire", "choir", "lyre", "sire", "spire", "entire"],
        F: ["stone", "alone", "throne", "tone", "known", "grown"],
        G: ["grace", "place", "face", "trace", "embrace", "space"],
    };
}
function approxSyllables(word) {
    const cleaned = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!cleaned)
        return 1;
    const vowels = cleaned.match(/[aeiouy]+/g);
    let count = vowels ? vowels.length : 1;
    if (cleaned.endsWith("e") && count > 1)
        count -= 1;
    return Math.max(1, count);
}
function capitalize(line) {
    if (!line)
        return line;
    return line.charAt(0).toUpperCase() + line.slice(1);
}
function sample(items, random) {
    if (items.length === 0) {
        throw new Error("Cannot sample from an empty array");
    }
    const index = Math.floor(random() * items.length);
    return items[index] ?? items[0];
}
function mulberry32(seed) {
    let t = seed >>> 0;
    return function () {
        t += 0x6D2B79F5;
        let r = Math.imul(t ^ (t >>> 15), 1 | t);
        r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
        return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
}
function xorshift32(seed) {
    let x = seed >>> 0;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return x >>> 0;
}
async function main() {
    const transport = new StdioServerTransport();
    const server = new Server({ name: "sonnet-mcp-server", version: "1.0.0" }, {
        capabilities: {
            tools: {},
        },
    });
    const GenerateSonnetParams = z.object({
        topic: z.string().min(1, "topic is required"),
        seed: z.number().optional(),
    });
    // Advertise tools
    server.setRequestHandler(ListToolsRequestSchema, async () => {
        return {
            tools: [
                {
                    name: "generate_sonnet",
                    description: "Generate a 14-line sonnet about a topic using a local algorithm",
                    inputSchema: {
                        type: "object",
                        properties: {
                            topic: {
                                type: "string",
                                description: "Topic of the sonnet",
                            },
                            seed: {
                                type: "number",
                                description: "Optional seed for reproducibility",
                            },
                        },
                    },
                },
            ],
        };
    });
    // Handle tool calls
    server.setRequestHandler(CallToolRequestSchema, async (request) => {
        const { name, arguments: args } = request.params;
        if (name !== "generate_sonnet") {
            throw new Error(`Unknown tool: ${name}`);
        }
        const parsed = GenerateSonnetParams.parse(args ?? {});
        const poem = generateSonnet(parsed.topic, parsed.seed);
        return {
            content: [{ type: "text", text: poem }],
        };
    });
    await server.connect(transport);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
