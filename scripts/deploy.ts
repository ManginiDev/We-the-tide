import { $ } from 'bun';
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dir, '..');
const dist = join(root, 'dist');
const gitDir = join(root, '.git');
const index = join(gitDir, 'deploy-index');

$.cwd(root);

if ((await $`git status --porcelain`.text()).trim()) throw new Error('Commit your changes before deploying.');

await $`${process.execPath} run build`;

writeFileSync(join(dist, '.nojekyll'), '');
mkdirSync(join(dist, 'licenses'), { recursive: true });
for (const font of ['inter', 'space-grotesk', 'sometype-mono']) {
  copyFileSync(join(root, 'node_modules/@fontsource', font, 'LICENSE'), join(dist, 'licenses', `${font}.txt`));
}

rmSync(index, { force: true });
const env = { ...process.env, GIT_INDEX_FILE: index };
await $`git --git-dir=${gitDir} --work-tree=${dist} add -A -f .`.cwd(dist).env(env);
const tree = (await $`git write-tree`.env(env).text()).trim();
rmSync(index, { force: true });

const remote = await $`git ls-remote --heads origin gh-pages`.text();
let parent: string[] = [];
if (remote.trim()) {
  await $`git fetch -q origin gh-pages`;
  parent = ['-p', (await $`git rev-parse FETCH_HEAD`.text()).trim()];
}

const source = (await $`git rev-parse --short HEAD`.text()).trim();
const commit = (await $`git commit-tree ${tree} ${parent} -m ${`Deploy ${source}`}`.text()).trim();
await $`git push origin ${commit}:refs/heads/gh-pages`;
