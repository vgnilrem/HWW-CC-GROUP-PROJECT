import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const appDir = fileURLToPath(new URL("../.next/server/app/", import.meta.url));

function readPage(route) {
  return readFileSync(`${appDir}${route}.html`, "utf8");
}

test("home prerenders site metadata", () => {
  const html = readPage("index");
  assert.match(html, /<title>Health Wealth Wellness &amp; Community Care<\/title>/);
  assert.match(html, /name="description" content="Empowering individuals and families/);
  assert.match(html, /name="theme-color" content="#325e43"/);
});

test("home prerenders mission, work and team", () => {
  const html = readPage("index");
  for (const text of ["Our Mission", "Our Work", "Our Team", "Meeting Immediate Needs", "Pathways to Success"]) assert.ok(html.includes(text), text);
  for (const name of ["Andrew", "Anthony", "Lauren", "Quincy", "Sydni", "Merling"]) assert.ok(html.includes(name), name);
  for (const id of ['id="mission"', 'id="work"', 'id="team"']) assert.ok(html.includes(id), id);
});

test("header is prerendered on every page", () => {
  for (const route of ["index", "donate", "join"]) {
    const html = readPage(route);
    for (const label of ["About Us", "Donate", "Join Us", "Contact Us"]) assert.ok(html.includes(label), `${route}: ${label}`);
    assert.ok(html.includes('href="/#team"'), `${route}: about link`);
  }
});

test("donate links to zeffy", () => {
  const html = readPage("donate");
  assert.ok(html.includes("Support Our Mission"));
  assert.equal(html.split('href="https://www.zeffy.com/en-US/donation-form/pour-into-south-central"').length - 1, 2);
});

test("join renders the interest form", () => {
  const html = readPage("join");
  for (const text of ["Submit Interest", "Community Groups", "Volunteer", 'name="email"']) assert.ok(html.includes(text), text);
});

test("get involved has no placeholder iframe", () => {
  const html = readPage("get-involved");
  assert.ok(html.includes("Community Calendar"));
  assert.ok(!html.includes("YOUR_GOOGLE_CALENDAR_EMBED_LINK"));
  assert.ok(html.includes("Calendar coming soon."));
  assert.ok(!html.includes("<iframe"));
});
