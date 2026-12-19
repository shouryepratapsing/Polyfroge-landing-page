/* Shared data: connectors, categories, build modes, showcase tabs. */
(function () {
  "use strict";

  window.PF_CATS = [
    { id: "creative", label: "3D & design" },
    { id: "dev", label: "Code & teams" },
    { id: "data", label: "Database & backend" },
    { id: "ai", label: "AI services" }
  ];

  /* Brand marks are stored in assets/logos. Google AI Studio uses Google's
     own hosted favicon so the exact product mark is shown. */
  window.PF_CONNECTORS = [
    { n: 1, id: "blender", name: "Blender", cat: "creative", use: "3D modeling, animation and ad renders", logo: "assets/logos/blender.svg" },
    { n: 2, id: "godot", name: "Godot", cat: "creative", use: "Interactive 3D scenes and games", logo: "assets/logos/godot.svg" },
    { n: 3, id: "threejs", name: "Three.js", cat: "creative", use: "Real-time 3D for the web", logo: "assets/logos/threejs.svg" },
    { n: 4, id: "figma", name: "Figma", cat: "creative", use: "Import designs and brand styles", logo: "assets/logos/figma.svg" },
    { n: 5, id: "github", name: "GitHub", cat: "dev", use: "Version control and one-click deploy", logo: "assets/logos/github.svg" },
    { n: 6, id: "gitlab", name: "GitLab", cat: "dev", use: "Repositories and CI pipelines", logo: "assets/logos/gitlab.svg" },
    { n: 7, id: "visualstudio", name: "Visual Studio", cat: "dev", use: "Open any project in your editor", logo: "assets/logos/visualstudio.svg" },
    { n: 8, id: "linear", name: "Linear", cat: "dev", use: "Issues and sprint tracking", logo: "assets/logos/linear.svg" },
    { n: 9, id: "confluence", name: "Confluence", cat: "dev", use: "Specs, docs and team wikis", logo: "assets/logos/confluence.svg" },
    { n: 10, id: "prisma", name: "Prisma", cat: "data", use: "Type-safe ORM and migrations", logo: "assets/logos/prisma.svg" },
    { n: 11, id: "neon", name: "Neon PostgreSQL", cat: "data", use: "Database", logo: "assets/logos/neon.svg" },
    { n: 12, id: "supabase", name: "Supabase", cat: "data", use: "Auth, database, storage", logo: "assets/logos/supabase.svg" },
    { n: 13, id: "openai", name: "OpenAI", cat: "ai", use: "AI assistant and generation APIs", logo: "assets/logos/openai.svg" },
    { n: 14, id: "googleaistudio", name: "Google AI Studio", cat: "ai", use: "Gemini AI", logo: "https://www.gstatic.com/aistudio/ai_studio_favicon_2_32x32.svg" },
    { n: 15, id: "replicate", name: "Replicate", cat: "ai", use: "Hosted AI models", logo: "assets/logos/replicate.svg" }
  ];

  window.PF_MODES = [
    { id: "web3d", label: "3D website", example: "A 3D website for a sneaker brand: rotating shoe, scroll animations, dark theme." },
    { id: "site", label: "Website", example: "A clean portfolio website for a photographer with a gallery and a contact form." },
    { id: "anim", label: "Blender animation", example: "A 10-second animation of a glass logo spinning on a neon floor." },
    { id: "model", label: "3D model", example: "A low-poly treasure chest, game-ready, exported as GLB." },
    { id: "ad", label: "3D ad", example: "A 3D ad for a perfume bottle, 9:16, slow camera orbit, gold on black." },
    { id: "game", label: "Godot game", example: "A Godot mini-game where a ball rolls through a neon maze." }
  ];

  window.PF_ENGINES = [
    { id: "auto", label: "Auto engine" },
    { id: "three", label: "Three.js" },
    { id: "blender", label: "Blender" },
    { id: "godot", label: "Godot" }
  ];

  window.PF_TABS = [
    {
      id: "web3d", label: "3D websites", shape: "torusKnot", palette: "aurora", mode: "web3d",
      title: "3D websites people remember",
      text: "Describe the scene - a product viewer, a scroll-driven story, an animated hero - and get a fast, responsive Three.js site you can publish or export as code.",
      points: ["Scroll and pointer driven 3D scenes", "Optimised models, lazy-loaded on mobile", "Export clean HTML, CSS and JavaScript"],
      example: "A 3D website for a sneaker brand: rotating shoe, scroll animations, dark theme."
    },
    {
      id: "site", label: "Simple websites", shape: "roundedBox", palette: "mint", mode: "site",
      title: "Simple websites, done in minutes",
      text: "Landing pages, portfolios, shops and dashboards. Clean layouts, SEO basics, forms and logins wired to your database.",
      points: ["Mobile-first, accessible layouts", "Auth, database and storage via Supabase or Neon", "Deploy in one click or download the code"],
      example: "A clean portfolio website for a photographer with a gallery and a contact form."
    },
    {
      id: "anim", label: "Blender animation", shape: "torus", palette: "ocean", mode: "anim",
      title: "3D animation, rendered with Blender",
      text: "Turn a prompt or a storyboard into scenes, lights, camera moves and finished renders, powered by Blender under the hood.",
      points: ["Text-to-scene with camera and lighting presets", "Render to MP4, GIF or image sequence", "Open the .blend file and keep editing"],
      example: "A 10-second animation of a glass logo spinning on a neon floor."
    },
    {
      id: "model", label: "3D models", shape: "lowPoly", palette: "violet", mode: "model",
      title: "3D model design without the grind",
      text: "Generate base meshes, refine materials and export game-ready or web-ready models in the formats you need.",
      points: ["Low-poly and realistic styles", "PBR materials and clean UVs", "Export GLB, FBX or OBJ"],
      example: "A low-poly treasure chest, game-ready, exported as GLB."
    },
    {
      id: "ad", label: "3D ads", shape: "sphere", palette: "sunset", mode: "ad",
      title: "3D product ads that stop the scroll",
      text: "Blender-quality product shots and motion loops sized for every placement, from one prompt and your brand colours.",
      points: ["9:16, 1:1 and 16:9 in one go", "Brand colours, logos and typography", "Looping clips for social and web"],
      example: "A 3D ad for a perfume bottle, 9:16, slow camera orbit, gold on black."
    },
    {
      id: "game", label: "Godot games", shape: "pyramid", palette: "lime", mode: "game",
      title: "Playable scenes with Godot",
      text: "Prototype levels, characters and interactions, then open the project in Godot to polish and ship.",
      points: ["Scenes, physics and controls scaffolded", "Assets from your 3D model library", "Export-ready Godot project"],
      example: "A Godot mini-game where a ball rolls through a neon maze."
    }
  ];
})();
