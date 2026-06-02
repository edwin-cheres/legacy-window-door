import { GalleryProject } from "../types";

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "g1",
    title: "The 500lb Monster Window Mastery",
    category: "monster",
    location: "Belleville, IL",
    beforeImg: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    difficulty: "Extremely High",
    weight: "500 lbs",
    specs: ["Triple-pane laminated security glass", "Structural steel header reinforcements", "Pre-shimmed structural perimeter"],
    description: "Our team was called to replace a massive decayed timber frame window. We engineered a customized dual-header beam to support the brick structure, and hoisted a heavy 500lb triple-layered picture window using pneumatic suction gears. Spotless floor coverings kept the owner's white oak planks flawless throughout.",
    featured: true
  },
  {
    id: "g2",
    title: "3rd-Story Cliffside Precision",
    category: "windows",
    location: "Edwardsville, IL",
    beforeImg: "https://images.unsplash.com/photo-1527030280862-64139fbe04ca?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    difficulty: "Specialist Crane Required",
    weight: "320 lbs",
    specs: ["Advanced warm-edge spacer seals", "Heavy composite structural frames", "Integrated low-E argon fills"],
    description: "High-elevation scaffolding install requiring custom pick-boards and harness line tie-backs. We swapped original draft sashes with black co-extruded slimline casements on the third level, eliminating solar-heat warp and establishing sound shielding from regional highway noise.",
    featured: true
  },
  {
    id: "g3",
    title: "Black Co-Extruded Modern Farmhouse",
    category: "windows",
    location: "O'Fallon, IL",
    beforeImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    difficulty: "Standard Precision",
    specs: ["Black Out / White In dual color-way", "Slim-profile structural vinyl", "Multi-point locking cam system"],
    description: "An elegant visual facelift. Retrofitted 18 double-hung sashes with modern Black Exterior and White Interior frames. This design gives the home a premium visual boundary outside while keeping the indoor atmosphere bright, airy, and soft.",
    featured: true
  },
  {
    id: "g4",
    title: "Panoramic Multi-Slide Patio Portal",
    category: "doors",
    location: "Swansea, IL",
    beforeImg: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    difficulty: "High",
    weight: "410 lbs",
    specs: ["Zero-barrier flush threshold", "Dual-point mortise security locking", "Low-emissivity glazed sliding pane"],
    description: "Removed a leaking, tight swinging door frame and opened the rough masonry layout to install a monumental 12-foot multi-slide patio door system. Features an ultra-smooth gliding tracks allowing single-finger push convenience.",
    featured: false
  },
  {
    id: "g5",
    title: "Craftsman Custom Iron-Core Entry Gate",
    category: "doors",
    location: "Fairview Heights, IL",
    beforeImg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
    difficulty: "Standard Precision",
    specs: ["Heavy insulated steel core", "Rustic oak fiberglass textured skin", "Pristine double perimeter weathershields"],
    description: "Designed a secure composite entry gate that mimics genuine warm-grain stained oak, complete with heavy satin glass side-lites and smart multi-force deadbolts.",
    featured: false
  }
];
