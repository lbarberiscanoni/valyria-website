import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://localhost:3147");
async function visit(path) {
  const url = new URL(path, base);
  const response = await fetch(url);
  assert.equal(new URL(response.url).origin, base.origin, "Unexpected redirect");
  assert.equal(response.status, 200, path);
  return (await response.text()).replace(/<script[^>]*>.*?<\/script>/gs, "");
}

const home = await visit("/");
const legacy = await fetch(new URL("/case-studies/pitchwell", base), { redirect: "manual" });
assert.equal(legacy.status, 308);
assert.equal(new URL(legacy.headers.get("location"), base).href, new URL("/work#pitchwell", base).href);
const projects = [...home.matchAll(/href="(\/work#[^"]+)"/g)];
assert.ok(projects.length >= 2, "Featured work should link to specific projects");
const work = await visit(projects[0][1]);
const pitchwell = work.match(/<article id="pitchwell"[^>]*>(.*?)<\/article>/s)?.[1];
assert.ok(pitchwell?.includes('aria-label="Play PitchWell walkthrough"') && pitchwell.includes('/demos/pitchwell.mp4'));
assert.ok(pitchwell.includes("A Kind of Hope") && pitchwell.includes('href="https://gopitchwell.com/"'));
assert.ok((await visit("/services")).includes('href="/work#pitchwell"'));
for (const [, href] of projects) {
  assert.ok(work.includes('id="' + href.split("#")[1] + '"'), href);
}
assert.ok(!work.includes('href="#"'), "No dead demo links");
for (const path of ["/work", "/team", "/services", "/testimonials"]) {
  assert.ok(home.includes('href="' + path + '"'), path);
  const page = path === "/work" ? work : await visit(path);
  assert.ok(page.includes("<h1") && page.includes('href="/"'), path);
  if (path === "/services") assert.ok(page.includes("mailto:contact@valyriastudios.com"));
}
console.log("Portfolio, project anchors, navigation and contact links passed");
