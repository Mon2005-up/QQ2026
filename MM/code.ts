// ============================================
// Figma Plugin Script - Journal App (Both Screens)
//
// HOW TO USE:
// 1. Open your Figma file
// 2. Navigate to the page "20260405" (node-id: 49-164)
// 3. Go to: Plugins > Development > New Plugin > Figma Design
// 4. Name it anything (e.g., "Journal App")
// 5. Click "Save & close" in the code editor
// 6. Then: Plugins > Development > Open console
// 7. In the console, paste this entire script and press Enter
//
// OR: Use Quick Actions (Cmd/Ctrl + /) > "Run last plugin"
// ============================================

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return { r, g, b };
}

function solidPaint(hex) {
  return { type: 'SOLID', color: hexToRgb(hex) };
}

async function loadFont(family, style) {
  await figma.loadFontAsync({ family, style });
}

async function txt(parent, text, opts) {
  const node = figma.createText();
  const style = opts.fontStyle || "Regular";
  const family = opts.fontFamily || "Inter";
  await loadFont(family, style);
  node.fontName = { family, style };
  node.characters = text;
  node.fontSize = opts.fontSize || 14;
  if (opts.fills) node.fills = [solidPaint(opts.fills)];
  if (opts.lineHeight) node.lineHeight = { unit: 'PIXELS', value: opts.lineHeight };
  if (opts.letterSpacing) node.letterSpacing = { unit: 'PIXELS', value: opts.letterSpacing };
  if (opts.textAlignHorizontal) node.textAlignHorizontal = opts.textAlignHorizontal;
  if (parent) parent.appendChild(node);
  if (opts.layoutSizingHorizontal) node.layoutSizingHorizontal = opts.layoutSizingHorizontal;
  if (opts.layoutSizingVertical) node.layoutSizingVertical = opts.layoutSizingVertical;
  return node;
}

function frame(name, opts) {
  const f = figma.createFrame();
  f.name = name;
  if (opts.w && opts.h) f.resize(opts.w, opts.h);
  if (opts.fills) f.fills = [solidPaint(opts.fills)];
  else if (opts.noFill) f.fills = [];
  if (opts.layout) {
    f.layoutMode = opts.layout;
    if (opts.gap !== undefined) f.itemSpacing = opts.gap;
    f.primaryAxisAlignItems = opts.mainAlign || "MIN";
    f.counterAxisAlignItems = opts.crossAlign || "MIN";
  }
  if (opts.pt !== undefined) f.paddingTop = opts.pt;
  if (opts.pb !== undefined) f.paddingBottom = opts.pb;
  if (opts.pl !== undefined) f.paddingLeft = opts.pl;
  if (opts.pr !== undefined) f.paddingRight = opts.pr;
  if (opts.pad !== undefined) {
    f.paddingTop = opts.pad; f.paddingBottom = opts.pad;
    f.paddingLeft = opts.pad; f.paddingRight = opts.pad;
  }
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.clip) f.clipsContent = true;
  if (opts.topLeft !== undefined) f.topLeftRadius = opts.topLeft;
  if (opts.topRight !== undefined) f.topRightRadius = opts.topRight;
  if (opts.bottomLeft !== undefined) f.bottomLeftRadius = opts.bottomLeft;
  if (opts.bottomRight !== undefined) f.bottomRightRadius = opts.bottomRight;
  return f;
}

function appendFill(parent, child) {
  parent.appendChild(child);
  child.layoutSizingHorizontal = "FILL";
  return child;
}

// =============================================
// SCREEN 1: Home Screen
// =============================================
async function createHomeScreen() {
  const phone = frame("Home Screen", {
    w: 393, h: 852, fills: "#F0EBE3",
    layout: "VERTICAL", gap: 18, mainAlign: "MIN", crossAlign: "MIN",
    pt: 56, pl: 24, pr: 24, pb: 0, clip: true, radius: 44
  });

  // Status Bar
  const sb = frame("Status Bar", { w: 345, h: 20, noFill: true, layout: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
  appendFill(phone, sb);
  await txt(sb, "9:41", { fontSize: 15, fontStyle: "Semi Bold", fills: "#1A1A1A" });
  const si = frame("Icons", { w: 70, h: 14, noFill: true, layout: "HORIZONTAL", gap: 6, crossAlign: "CENTER" });
  sb.appendChild(si);
  const s1 = frame("Signal", { w: 18, h: 12, fills: "#1A1A1A", radius: 2 }); si.appendChild(s1);
  const s2 = frame("WiFi", { w: 16, h: 12, fills: "#1A1A1A", radius: 2 }); si.appendChild(s2);
  const s3 = frame("Battery", { w: 25, h: 12, fills: "#1A1A1A", radius: 3 }); si.appendChild(s3);

  // Header
  const hdr = frame("Header", { w: 345, h: 48, noFill: true, layout: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
  appendFill(phone, hdr);
  await txt(hdr, "Hi, Jose Maria", { fontSize: 28, fontStyle: "Bold", fills: "#1A1A1A", lineHeight: 34 });
  const av = figma.createEllipse(); av.name = "Avatar"; av.resize(48, 48); av.fills = [solidPaint("#D4A574")]; hdr.appendChild(av);

  // Day Selector Section
  const daySection = frame("Day Selector", { w: 345, h: 74, noFill: true, layout: "VERTICAL", gap: 8 });
  appendFill(phone, daySection);

  // Day labels
  const dayLabels = frame("Day Labels", { w: 345, h: 18, noFill: true, layout: "HORIZONTAL", gap: 0, mainAlign: "SPACE_BETWEEN" });
  appendFill(daySection, dayLabels);
  for (const d of ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) {
    const t = await txt(null, d, { fontSize: 13, fontStyle: "Medium", fills: d === "Thu" ? "#1A1A1A" : "#AAAAAA", textAlignHorizontal: "CENTER" });
    t.resize(44, 18); t.textAlignHorizontal = "CENTER";
    dayLabels.appendChild(t);
    t.layoutSizingHorizontal = "FILL";
  }

  // Date circles
  const dateRow = frame("Dates", { w: 345, h: 44, noFill: true, layout: "HORIZONTAL", gap: 0, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
  appendFill(daySection, dateRow);
  for (const d of [7, 8, 9, 10, 11, 12, 13]) {
    const dc = frame(`Date ${d}`, {
      w: 44, h: 44,
      fills: d === 10 ? "#1A1A1A" : "#E8E3DB",
      layout: "VERTICAL", mainAlign: "CENTER", crossAlign: "CENTER", radius: 22
    });
    await txt(dc, String(d), { fontSize: 16, fontStyle: "Semi Bold", fills: d === 10 ? "#FFFFFF" : "#1A1A1A", textAlignHorizontal: "CENTER" });
    dateRow.appendChild(dc);
    dc.layoutSizingHorizontal = "FILL";
  }

  // My Journal header
  const jh = frame("Journal Header", { w: 345, h: 26, noFill: true, layout: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
  appendFill(phone, jh);
  await txt(jh, "My Journal", { fontSize: 20, fontStyle: "Bold", fills: "#1A1A1A" });
  await txt(jh, "See all", { fontSize: 14, fontStyle: "Regular", fills: "#AAAAAA" });

  // Journal Card Area
  const cardArea = frame("Journal Card Area", { w: 345, h: 210, noFill: true, layout: "HORIZONTAL", gap: 0 });
  appendFill(phone, cardArea);

  // Yellow card
  const yc = frame("Morning Card", {
    w: 300, h: 210, fills: "#F2C94C", radius: 24,
    layout: "VERTICAL", gap: 6, pt: 22, pl: 22, pr: 22, pb: 0, clip: true
  });
  cardArea.appendChild(yc);
  yc.layoutSizingHorizontal = "FILL";

  await txt(yc, "Let\u2019s start your day", { fontSize: 18, fontStyle: "Bold", fills: "#2D2D2D", lineHeight: 24 });
  await txt(yc, "Begin with a mindful\nmorning reflections.", { fontSize: 13, fontStyle: "Regular", fills: "#555555", lineHeight: 18 });

  // Illustration area (sun + landscape)
  const illus = frame("Illustration", { w: 260, h: 110, noFill: true });
  yc.appendChild(illus);
  illus.layoutSizingHorizontal = "FILL";

  // Sky gradient-like background
  const sky = frame("Sky", { w: 260, h: 110, fills: "#F2C94C" });
  sky.x = 0; sky.y = 0;
  illus.appendChild(sky);

  // Sun
  const sun = figma.createEllipse(); sun.name = "Sun"; sun.resize(55, 55);
  sun.fills = [solidPaint("#F2994A")]; sun.x = 102; sun.y = 5; illus.appendChild(sun);

  // Sun face
  const le = figma.createEllipse(); le.resize(4, 6); le.fills = [solidPaint("#2D2D2D")]; le.x = 118; le.y = 22; illus.appendChild(le);
  const re = figma.createEllipse(); re.resize(4, 6); re.fills = [solidPaint("#2D2D2D")]; re.x = 136; re.y = 22; illus.appendChild(re);
  // Smile
  const smile = figma.createEllipse(); smile.resize(16, 8); smile.fills = [solidPaint("#2D2D2D")]; smile.x = 121; smile.y = 33; illus.appendChild(smile);
  // Cover top of smile to make it a curve
  const smileCover = figma.createRectangle(); smileCover.resize(16, 5); smileCover.fills = [solidPaint("#F2994A")]; smileCover.x = 121; smileCover.y = 33; illus.appendChild(smileCover);

  // Green hills/trees
  const ground = figma.createRectangle(); ground.name = "Ground"; ground.resize(280, 45);
  ground.fills = [solidPaint("#7CB342")]; ground.x = -10; ground.y = 70; ground.cornerRadius = 0; illus.appendChild(ground);

  // Tree-like shapes (triangles approximated with rounded rects)
  const tree1 = figma.createRectangle(); tree1.resize(20, 35); tree1.fills = [solidPaint("#2E7D32")];
  tree1.cornerRadius = 6; tree1.topLeftRadius = 10; tree1.topRightRadius = 10; tree1.x = 30; tree1.y = 42; illus.appendChild(tree1);

  const tree2 = figma.createRectangle(); tree2.resize(22, 40); tree2.fills = [solidPaint("#388E3C")];
  tree2.cornerRadius = 6; tree2.topLeftRadius = 10; tree2.topRightRadius = 10; tree2.x = 55; tree2.y = 38; illus.appendChild(tree2);

  const tree3 = figma.createRectangle(); tree3.resize(18, 30); tree3.fills = [solidPaint("#2E7D32")];
  tree3.cornerRadius = 6; tree3.topLeftRadius = 10; tree3.topRightRadius = 10; tree3.x = 200; tree3.y = 48; illus.appendChild(tree3);

  const tree4 = figma.createRectangle(); tree4.resize(20, 35); tree4.fills = [solidPaint("#388E3C")];
  tree4.cornerRadius = 6; tree4.topLeftRadius = 10; tree4.topRightRadius = 10; tree4.x = 222; tree4.y = 43; illus.appendChild(tree4);

  // Birds (small V shapes using lines)
  const bird1a = figma.createRectangle(); bird1a.resize(8, 1.5); bird1a.fills = [solidPaint("#333333")]; bird1a.rotation = 20; bird1a.x = 70; bird1a.y = 15; illus.appendChild(bird1a);
  const bird1b = figma.createRectangle(); bird1b.resize(8, 1.5); bird1b.fills = [solidPaint("#333333")]; bird1b.rotation = -20; bird1b.x = 78; bird1b.y = 15; illus.appendChild(bird1b);

  const bird2a = figma.createRectangle(); bird2a.resize(6, 1.2); bird2a.fills = [solidPaint("#333333")]; bird2a.rotation = 20; bird2a.x = 170; bird2a.y = 12; illus.appendChild(bird2a);
  const bird2b = figma.createRectangle(); bird2b.resize(6, 1.2); bird2b.fills = [solidPaint("#333333")]; bird2b.rotation = -20; bird2b.x = 176; bird2b.y = 12; illus.appendChild(bird2b);

  // Evening tab
  const et = frame("Evening Tab", {
    w: 38, h: 130, fills: "#C4B9A8", radius: 0,
    layout: "VERTICAL", mainAlign: "CENTER", crossAlign: "CENTER"
  });
  et.topRightRadius = 14; et.bottomRightRadius = 14;
  cardArea.appendChild(et);

  const evText = await txt(null, "Evening", { fontSize: 13, fontStyle: "Medium", fills: "#555555" });
  et.appendChild(evText);
  evText.rotation = -90;

  // Quick Journal header
  const qh = frame("Quick Journal Header", { w: 345, h: 26, noFill: true, layout: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
  appendFill(phone, qh);
  await txt(qh, "Quick Journal", { fontSize: 20, fontStyle: "Bold", fills: "#1A1A1A" });
  await txt(qh, "See all", { fontSize: 14, fontStyle: "Regular", fills: "#AAAAAA" });

  // Quick Journal Cards
  const qCards = frame("Quick Journal Cards", { w: 345, h: 135, noFill: true, layout: "HORIZONTAL", gap: 12, clip: true });
  appendFill(phone, qCards);

  // Card helper
  async function quickCard(title, emoji, subtitle, tag1, tag1Color, tag1TextColor, tag2, tag2Color, tag2TextColor) {
    const c = frame(title, {
      w: 165, h: 135, fills: "#FFFFFF", radius: 20,
      layout: "VERTICAL", gap: 4, pt: 16, pl: 16, pr: 16, pb: 14
    });

    await txt(c, `${title} ${emoji}`, { fontSize: 15, fontStyle: "Semi Bold", fills: "#1A1A1A", lineHeight: 20 });
    await txt(c, subtitle, { fontSize: 12, fontStyle: "Regular", fills: "#999999", lineHeight: 16 });

    // Spacer to push tags down
    const sp = frame("Spacer", { w: 10, h: 10, noFill: true });
    c.appendChild(sp);
    sp.layoutSizingHorizontal = "FILL";
    sp.layoutSizingVertical = "FILL";

    const tags = frame("Tags", { w: 140, h: 26, noFill: true, layout: "HORIZONTAL", gap: 6 });
    c.appendChild(tags);
    tags.layoutSizingHorizontal = "FILL";

    const t1 = frame(tag1, { fills: tag1Color, radius: 13, layout: "HORIZONTAL", pl: 10, pr: 10, pt: 5, pb: 5 });
    tags.appendChild(t1);
    await txt(t1, tag1, { fontSize: 11, fontStyle: "Medium", fills: tag1TextColor });

    const t2 = frame(tag2, { fills: tag2Color, radius: 13, layout: "HORIZONTAL", pl: 10, pr: 10, pt: 5, pb: 5 });
    tags.appendChild(t2);
    await txt(t2, tag2, { fontSize: 11, fontStyle: "Medium", fills: tag2TextColor });

    return c;
  }

  const c1 = await quickCard("Pause & reflect", "\u2728", "What are you grateful\nfor today?", "Today", "#F0EBE3", "#777777", "Personal", "#FADEC9", "#C4884A");
  qCards.appendChild(c1);
  c1.layoutSizingHorizontal = "FILL";

  const c2 = await quickCard("Set Intentions", "\ud83d\ude0a", "How do you want\nto feel?", "Today", "#F0EBE3", "#777777", "Family", "#E8D5F5", "#9B59B6");
  qCards.appendChild(c2);
  c2.layoutSizingHorizontal = "FILL";

  // Bottom Navigation
  const bn = frame("Bottom Navigation", {
    w: 393, h: 84, fills: "#FFFFFF",
    layout: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER",
    pl: 28, pr: 28, pt: 12, pb: 28
  });
  bn.topLeftRadius = 28; bn.topRightRadius = 28;
  phone.appendChild(bn);
  bn.layoutSizingHorizontal = "FILL";

  const navItems = [
    { label: "Home", active: true },
    { label: "Explore", active: false },
    { label: "+", active: false },
    { label: "Journey", active: false },
    { label: "Profile", active: false },
  ];

  for (const item of navItems) {
    const ni = frame(item.label, { w: 50, h: 44, noFill: true, layout: "VERTICAL", gap: 4, mainAlign: "CENTER", crossAlign: "CENTER" });

    if (item.label === "+") {
      const pb = figma.createEllipse(); pb.resize(44, 44); pb.fills = [solidPaint("#1A1A1A")]; ni.appendChild(pb);
    } else {
      const icon = frame("icon", { w: 22, h: 22, fills: item.active ? "#1A1A1A" : "#CCCCCC", radius: 4 });
      ni.appendChild(icon);
      await txt(ni, item.label, { fontSize: 10, fontStyle: "Medium", fills: item.active ? "#1A1A1A" : "#CCCCCC", textAlignHorizontal: "CENTER" });
    }
    bn.appendChild(ni);
    ni.layoutSizingHorizontal = "FILL";
  }

  return phone;
}

// =============================================
// SCREEN 2: My Journal Screen
// =============================================
async function createMyJournalScreen() {
  const phone = frame("My Journal Screen", {
    w: 393, h: 852, fills: "#F5F2ED",
    layout: "VERTICAL", gap: 0, mainAlign: "MIN", crossAlign: "CENTER",
    pt: 56, pl: 0, pr: 0, pb: 0, clip: true, radius: 44
  });

  // Status Bar
  const sb = frame("Status Bar", { w: 345, h: 20, noFill: true, layout: "HORIZONTAL", mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", pl: 24, pr: 24 });
  phone.appendChild(sb);
  sb.layoutSizingHorizontal = "FILL";
  await txt(sb, "9:41", { fontSize: 15, fontStyle: "Semi Bold", fills: "#1A1A1A" });
  const si = frame("Icons", { w: 70, h: 14, noFill: true, layout: "HORIZONTAL", gap: 6, crossAlign: "CENTER" });
  sb.appendChild(si);
  frame("Signal", { w: 18, h: 12, fills: "#1A1A1A", radius: 2 }).name = "Signal"; si.appendChild(figma.currentPage.children[figma.currentPage.children.length - 1]);
  // Fixed: create inside si directly
  const sig = frame("Signal", { w: 18, h: 12, fills: "#1A1A1A", radius: 2 }); si.appendChild(sig);
  const wf = frame("WiFi", { w: 16, h: 12, fills: "#1A1A1A", radius: 2 }); si.appendChild(wf);
  const bat = frame("Battery", { w: 25, h: 12, fills: "#1A1A1A", radius: 3 }); si.appendChild(bat);

  // Spacer
  const sp0 = frame("Spacer", { w: 393, h: 10, noFill: true });
  phone.appendChild(sp0);
  sp0.layoutSizingHorizontal = "FILL";

  // Navigation Bar
  const nav = frame("Nav Bar", {
    w: 345, h: 44, noFill: true, layout: "HORIZONTAL",
    mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER", pl: 24, pr: 24
  });
  phone.appendChild(nav);
  nav.layoutSizingHorizontal = "FILL";

  // Back button
  const backFrame = frame("Back", { w: 32, h: 32, noFill: true });
  nav.appendChild(backFrame);
  await txt(backFrame, "<", { fontSize: 22, fontStyle: "Regular", fills: "#1A1A1A" });

  await txt(nav, "My Journal", { fontSize: 18, fontStyle: "Semi Bold", fills: "#1A1A1A" });

  // More button
  const moreBtn = frame("More", { w: 32, h: 32, fills: "#E8E3DB", radius: 16 });
  nav.appendChild(moreBtn);
  const d1 = figma.createEllipse(); d1.resize(4, 4); d1.fills = [solidPaint("#1A1A1A")]; d1.x = 7; d1.y = 14; moreBtn.appendChild(d1);
  const d2 = figma.createEllipse(); d2.resize(4, 4); d2.fills = [solidPaint("#1A1A1A")]; d2.x = 14; d2.y = 14; moreBtn.appendChild(d2);
  const d3 = figma.createEllipse(); d3.resize(4, 4); d3.fills = [solidPaint("#1A1A1A")]; d3.x = 21; d3.y = 14; moreBtn.appendChild(d3);

  // Spacer
  const sp1 = frame("Spacer", { w: 393, h: 20, noFill: true });
  phone.appendChild(sp1);
  sp1.layoutSizingHorizontal = "FILL";

  // White content area
  const content = frame("Content Area", {
    w: 393, h: 600, fills: "#FFFFFF",
    layout: "VERTICAL", gap: 6, mainAlign: "MIN", crossAlign: "CENTER",
    pt: 36, pl: 28, pr: 28, pb: 32
  });
  content.topLeftRadius = 32; content.topRightRadius = 32;
  phone.appendChild(content);
  content.layoutSizingHorizontal = "FILL";
  content.layoutSizingVertical = "FILL";

  // Number 420
  await txt(content, "420", {
    fontSize: 72, fontStyle: "Bold", fills: "#1A1A1A", textAlignHorizontal: "CENTER", lineHeight: 80
  });

  // Subtitle
  await txt(content, "Celebrate what made you smile today.", {
    fontSize: 14, fontStyle: "Regular", fills: "#999999", textAlignHorizontal: "CENTER"
  });

  // Spacer
  const sp2 = frame("Spacer", { w: 337, h: 20, noFill: true });
  content.appendChild(sp2);
  sp2.layoutSizingHorizontal = "FILL";

  // Emotions header
  const emHeader = frame("Emotions Header", { w: 337, h: 50, noFill: true, layout: "VERTICAL", gap: 4 });
  content.appendChild(emHeader);
  emHeader.layoutSizingHorizontal = "FILL";
  await txt(emHeader, "Emotions", { fontSize: 20, fontStyle: "Bold", fills: "#1A1A1A" });
  await txt(emHeader, "Here are four core emotions for your journal", { fontSize: 13, fontStyle: "Regular", fills: "#AAAAAA" });

  // Spacer
  const sp3 = frame("Spacer", { w: 337, h: 12, noFill: true });
  content.appendChild(sp3);
  sp3.layoutSizingHorizontal = "FILL";

  // Emotion Bars
  const bars = frame("Emotion Bars", {
    w: 337, h: 200, noFill: true,
    layout: "HORIZONTAL", gap: 12, mainAlign: "SPACE_BETWEEN", crossAlign: "MAX"
  });
  content.appendChild(bars);
  bars.layoutSizingHorizontal = "FILL";

  const emotions = [
    { name: "Happy", pct: 48, h: 140, color: "#F2C94C" },
    { name: "Sad", pct: 33, h: 105, color: "#8B5E3C" },
    { name: "Calm", pct: 27, h: 88, color: "#C0392B" },
    { name: "Anxious", pct: 40, h: 125, color: "#6B6B4E" },
  ];

  for (const em of emotions) {
    const col = frame(em.name, {
      w: 75, h: 200, noFill: true,
      layout: "VERTICAL", gap: 6, mainAlign: "MAX", crossAlign: "CENTER"
    });
    bars.appendChild(col);
    col.layoutSizingHorizontal = "FILL";

    // Bar track
    const track = frame("Track", { w: 48, h: 140, fills: "#EDEAD9", radius: 24, clip: true });
    col.appendChild(track);

    // Bar fill
    const fill = frame("Fill", { w: 48, h: em.h, fills: em.color, radius: 24 });
    track.appendChild(fill);
    fill.y = 140 - em.h;

    // Percentage
    await txt(col, `${em.pct}%`, { fontSize: 14, fontStyle: "Semi Bold", fills: "#1A1A1A", textAlignHorizontal: "CENTER" });
    // Label
    await txt(col, em.name, { fontSize: 13, fontStyle: "Regular", fills: "#777777", textAlignHorizontal: "CENTER" });
  }

  // Spacer
  const sp4 = frame("Spacer", { w: 337, h: 6, noFill: true });
  content.appendChild(sp4);
  sp4.layoutSizingHorizontal = "FILL";
  sp4.layoutSizingVertical = "FILL";

  // Create a New Journal Button
  const btn = frame("Create Button", {
    w: 337, h: 56, fills: "#F2C94C", radius: 28,
    layout: "HORIZONTAL", mainAlign: "CENTER", crossAlign: "CENTER"
  });
  content.appendChild(btn);
  btn.layoutSizingHorizontal = "FILL";
  await txt(btn, "Create a New Journal", { fontSize: 16, fontStyle: "Semi Bold", fills: "#1A1A1A" });

  return phone;
}

// =============================================
// MAIN: Create both screens
// =============================================
(async () => {
  // Navigate to the target page if needed
  const targetPage = figma.root.children.find(p => p.name === "20260405") || figma.currentPage;
  if (targetPage !== figma.currentPage) {
    await figma.setCurrentPageAsync(targetPage);
  }

  // Find clear space
  let maxX = 0;
  for (const child of figma.currentPage.children) {
    const right = child.x + child.width;
    if (right > maxX) maxX = right;
  }

  const startX = maxX > 0 ? maxX + 100 : 100;

  // Create both screens
  const homeScreen = await createHomeScreen();
  homeScreen.x = startX;
  homeScreen.y = 0;

  const journalScreen = await createMyJournalScreen();
  journalScreen.x = startX + 393 + 60;
  journalScreen.y = 0;

  figma.viewport.scrollAndZoomIntoView([homeScreen, journalScreen]);
  figma.closePlugin("Both screens created successfully! \u2728");
})();
