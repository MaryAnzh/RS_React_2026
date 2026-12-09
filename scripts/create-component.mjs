import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const [, , name = "", ...flags] = process.argv;
const withConstants = flags.includes("--constants");

if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error("Usage: pnpm ui:component <PascalCaseName> [--constants]");
  process.exit(1);
}

const files = {
  "index.ts": `export { ${name} } from './${name}';
export type { ${name}Props } from './types';
`,
  [`${name}.tsx`]: `import type { ${name}Props } from './types';
import * as S from './styled';

export function ${name}({ children, ...rest }: ${name}Props) {
  return <S.${name}Wrap {...rest}>{children}</S.${name}Wrap>;
}
`,
  "styled.ts": `import styled from '@emotion/styled';

export const ${name}Wrap = styled.div\`\`;
`,
  "types.ts": `import type { ReactNode } from 'react';

export type ${name}Props = {
  children: ReactNode;
};
`,
  ...(withConstants && {
    "constants.ts": `export const ${name.toUpperCase()}_CONSTANTS = {} as const;
`,
  }),
};

const dir = path.resolve("src/components/ui", name);

try {
  await mkdir(dir); // throws EEXIST if the folder already exists
  for (const [file, content] of Object.entries(files)) {
    await writeFile(path.join(dir, file), content, { flag: "wx" });
  }
  console.log(`Created ${path.relative(process.cwd(), dir)}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
