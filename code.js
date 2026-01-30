// Figma plugin (pure JavaScript).
// UI is defined in ui.html (loaded into the special __html__ variable by Figma).

figma.showUI(__html__, { width: 240, height: 180 });

figma.ui.onmessage = (msg) => {
  if (!msg || typeof msg.type !== "string") return;

  if (msg.type === "create-shapes") {
    const raw = Number(msg.count);
    const count = Number.isFinite(raw) ? Math.max(0, Math.min(1000, Math.floor(raw))) : 0;

    const nodes = [];

    for (let i = 0; i < count; i++) {
      const rect = figma.createRectangle();
      rect.resize(100, 100);
      rect.x = i * 150;
      rect.y = 0;

      rect.fills = [
        {
          type: "SOLID",
          color: { r: Math.random(), g: Math.random(), b: Math.random() },
        },
      ];

      figma.currentPage.appendChild(rect);
      nodes.push(rect);
    }

    if (nodes.length) {
      figma.currentPage.selection = nodes;
      figma.viewport.scrollAndZoomIntoView(nodes);
    }

    figma.closePlugin();
    return;
  }

  if (msg.type === "cancel") {
    figma.closePlugin();
  }
};
