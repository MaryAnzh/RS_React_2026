import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [, , name = "", ...flags] = process.argv;
const withConstants = flags.includes("--constants");

if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error("Usage: pnpm ui:component <PascalCaseName> [--constants]");
  process.exit(1);
}

const uiDir = path.resolve("src/components/ui");
const componentDir = path.join(uiDir, name);
const indexPath = path.join(uiDir, "index.ts");
const rel = (target) => path.relative(process.cwd(), target);

const files = {
  "index.ts": `export { ${name} } from './${name}';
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
  [`${name}.test.tsx`]: `import { render, screen } from '@testing-library/react';
import { ${name} } from './${name}';

describe('${name}', () => {
  it('renders children', () => {
    render(<${name}>Hello</${name}>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
`,
  ...(withConstants && {
    "constants.ts": `export const ${name.toUpperCase()}_CONSTANTS = {} as const;
`,
  }),
};

const indexExport = `export * from './${name}';`;

try {
  await mkdir(componentDir); // throws EEXIST if the folder already exists

  const createdFiles = [];
  for (const [file, content] of Object.entries(files)) {
    const filePath = path.join(componentDir, file);
    await writeFile(filePath, content, { flag: "wx" });
    createdFiles.push(rel(filePath));
  }

  const indexSource = await readFile(indexPath, "utf8");
  const hasExport = indexSource.split(/\r?\n/).includes(indexExport);
  if (!hasExport) {
    const separator =
      indexSource === "" || indexSource.endsWith("\n") ? "" : "\n";
    await writeFile(indexPath, `${indexSource}${separator}${indexExport}\n`);
  }

  console.log(`Created folder: ${rel(componentDir)}`);
  for (const file of createdFiles) {
    console.log(`  - ${file}`);
  }
  console.log(
    hasExport
      ? `Already exported in: ${rel(indexPath)}`
      : `Updated: ${rel(indexPath)}`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
