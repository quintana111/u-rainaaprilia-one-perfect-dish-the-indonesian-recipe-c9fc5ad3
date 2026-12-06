import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Never write the entry into the repo dir itself: if the resolved output
// path lands inside this script's directory, fall back to /output/entry.txt.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

const ENTRY = `Rawon Surabaya: Beef in Black Kluwek Broth (serves 4)
Ingredients: 500 g beef shank, 4 kluwek nuts (soaked, flesh only), 8 shallots, 4 garlic cloves, 3 candlenuts, 2 cm turmeric, 2 cm ginger, 1 tsp coriander, 1/2 tsp cumin, 2 lemongrass stalks (bruised), 3 lime leaves, 2 cm galangal, 1.5 L water, 2 tbsp oil, salt, 1 tsp palm sugar. To serve: bean sprouts, spring onion, fried shallots, sambal, lime, steamed rice.
1. Simmer beef in the water 60-75 min until tender; lift out and slice, keep the broth.
2. Blend kluwek with shallots, garlic, candlenuts, turmeric, ginger, coriander, cumin. Fry in oil over medium heat 8 min until fragrant and the oil separates.
3. Add lemongrass, lime leaves, galangal; pour in broth and beef. Simmer 20 min on low.
4. Season with salt and palm sugar; the broth should turn deep black and glossy.
Serve over rice with sprouts, spring onion, fried shallots, sambal and lime. The broth smells of roasted nuts and lemongrass; the beef yields at a touch.`;

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) return join(resolve(outDir), "entry.txt");
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) return resolve(outputPath);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
const finalPath = outPath.startsWith(SCRIPT_DIR + "/") ? "/output/entry.txt" : outPath;
mkdirSync(dirname(finalPath), { recursive: true });
writeFileSync(finalPath, ENTRY, "utf8");
