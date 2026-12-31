// Installs the design skills this project uses into .agents/skills/ (gitignored).
//   npm run skills
// Versions are pinned so every machine and every agent session gets the same instructions.
// Needs git on PATH. It only downloads and copies files; it never runs code from the skills.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const DEST = resolve('.agents/skills');

const SKILLS = [
  {
    repo: 'https://github.com/pbakaus/impeccable',
    commit: '98b3a9d307d5e2477bac5fba66b557c8728bf3ad',
    license: 'Apache-2.0',
    folders: [{ from: '.agent/skills/impeccable', to: 'impeccable' }],
  },
  {
    repo: 'https://github.com/Leonxlnx/taste-skill',
    commit: '033b4aa63209158a6a8dd90c8a20bc2e782efbca',
    license: 'MIT',
    folders: [
      {
        from: 'skills/taste-skill',
        to: 'taste-skill',
        // 110 MB of sample art. The direction and review tools work without it.
        skip: 'assets',
        frontmatter: {
          name: 'taste-skill',
          description:
            'Art-direction specialist. Use only when the impeccable skill or AGENTS.md delegates a new page or a visual-direction question. Do not use for general UI edits, audits, polish or motion (use impeccable instead).',
        },
      },
      {
        from: 'skills/taste-copywriting',
        to: 'taste-copywriting',
        frontmatter: {
          name: 'taste-copywriting',
          description:
            'Copy specialist for wording on the site, in English and Arabic. Use only when the impeccable skill or AGENTS.md delegates copy. Do not use for layout, styling or motion.',
        },
      },
    ],
  },
  {
    repo: 'https://github.com/DavidHDev/react-bits',
    commit: '9dccc7e0f435e05c78c1464bce375cd37281b7d1',
    license: 'MIT + Commons Clause',
    folders: [
      {
        from: 'skills/react-bits',
        to: 'react-bits',
        frontmatter: {
          name: 'react-bits',
          description:
            'Motion component source. Use only after impeccable has decided that a specific interaction needs motion. Do not use to choose layout, colour, type or page structure, or to add decorative backgrounds.',
        },
      },
    ],
  },
];

const git = (cwd, ...args) => execFileSync('git', args, { cwd, stdio: ['ignore', 'ignore', 'inherit'] });

// Replaces the skill's own trigger text so only one skill answers a general design request.
function setFrontmatter(file, { name, description }) {
  const body = readFileSync(file, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  writeFileSync(file, `---\nname: ${name}\ndescription: ${JSON.stringify(description)}\n---\n${body}`);
}

// Impeccable ships its Antigravity build with the older .agent/ path.
function rewritePaths(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) rewritePaths(path);
    else if (entry.name.endsWith('.md')) {
      const text = readFileSync(path, 'utf8');
      const next = text.replaceAll('.agent/skills/', '.agents/skills/');
      if (next !== text) writeFileSync(path, next);
    }
  }
}

mkdirSync(DEST, { recursive: true });
for (const skill of SKILLS) {
  const temp = mkdtempSync(join(tmpdir(), 'skill-'));
  try {
    git(temp, 'init', '-q');
    git(temp, 'remote', 'add', 'origin', skill.repo);
    git(temp, 'sparse-checkout', 'set', '--no-cone', ...skill.folders.flatMap((f) => [`/${f.from}/`, ...(f.skip ? [`!/${f.from}/${f.skip}/`] : [])]));
    git(temp, 'fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', skill.commit);
    git(temp, 'checkout', '-q', 'FETCH_HEAD');
    for (const folder of skill.folders) {
      const target = join(DEST, folder.to);
      if (!existsSync(join(temp, folder.from, 'SKILL.md'))) throw new Error(`${folder.from}/SKILL.md is missing`);
      rmSync(target, { recursive: true, force: true });
      cpSync(join(temp, folder.from), target, { recursive: true });
      rewritePaths(target);
      if (folder.frontmatter) setFrontmatter(join(target, 'SKILL.md'), folder.frontmatter);
      console.log(`installed ${folder.to}  (${skill.commit.slice(0, 7)}, ${skill.license})`);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
console.log('\nDone. Reload skills in Antigravity (CLI: /skills reload) or start a new conversation.');
