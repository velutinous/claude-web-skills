import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "skills");
const skills = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, "file must start with YAML frontmatter");
  const fields = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) fields[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { fields, body: text.slice(match[0].length) };
}

test("there are skills to check", () => assert.ok(skills.length >= 5));

for (const name of skills) {
  test(`${name}: valid SKILL.md`, () => {
    const file = join(root, name, "SKILL.md");
    assert.ok(existsSync(file), "SKILL.md exists");
    const { fields, body } = frontmatter(readFileSync(file, "utf8"));
    assert.equal(fields.name, name, "frontmatter name matches the folder");
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/, "name is kebab-case");
    assert.ok(name.length <= 64, "name is at most 64 characters");
    assert.ok(fields.description?.length >= 40, "description says when to use the skill");
    assert.ok(fields.description.length <= 1024, "description is at most 1024 characters");
    assert.match(fields.description, /Use when/, "description states its trigger");
    assert.match(body, /^# /m, "body has a heading");
    assert.match(body, /## Report format/, "body defines the report format");
  });

  test(`${name}: listed in the README`, () => {
    const readme = readFileSync(join(root, "..", "README.md"), "utf8");
    assert.ok(readme.includes(`/${name}`), "README mentions the skill");
  });
}
