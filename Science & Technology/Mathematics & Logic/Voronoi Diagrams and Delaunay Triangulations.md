---
title: "Voronoi Diagrams and Delaunay Triangulations"
tags:
  - mathematics
  - computational-geometry
  - topology
  - spatial-algorithms
  - meshes
related:
  - "[[Planar Graphs, Kuratowski's Theorem, and Four-Coloring]]"
  - "[[Finite Element Method and Weak Formulations]]"
  - "[[Graph Theory - Minimum Spanning Trees (Kruskal and Prim) and Flow Networks]]"
created: 2026-12-01
updated: 2026-12-01
---

# Voronoi Diagrams and Delaunay Triangulations

## Overview
Voronoi diagrams and their geometric duals, Delaunay triangulations, partition space into nearest-neighbor regions and optimally well-shaped meshes, underpinning modern computational geometry.

## Core Mechanics & Foundations
Given a finite set of seed sites in Euclidean space, a Voronoi diagram divides the plane into convex polygonal cells such that every point inside cell i lies closer to site i than to any other seed. Connecting pairs of sites whose Voronoi cells share an edge produces the Delaunay triangulation, a planar graph satisfying the empty circumcircle property: no seed lies strictly inside the circumcircle of any Delaunay triangle. Among all possible triangulations of a planar point set, the Delaunay triangulation simultaneously maximizes the minimum interior angle, avoiding skinny, numerically ill-conditioned triangles.

## Modern Applications & Advanced Significance
Fortune's sweep-line algorithm constructs planar Voronoi diagrams in optimal O(n log n) time, matching the computational lower bound inherited from sorting. Beyond two dimensions, lifting sites onto a paraboloid in one higher dimension maps Delaunay facets directly onto the lower convex hull of the lifted point cloud. Furthermore, the Euclidean Minimum Spanning Tree of any planar point set is always a subgraph of its Delaunay triangulation, accelerating clustering and routing queries.

## Real-World Impact & Systems
Voronoi and Delaunay structures govern finite-element mesh generation, robotic obstacle-clearance motion planning (via Voronoi medial axes), cellular network tower coverage maps, crystal grain boundary modeling in metallurgy, and procedural terrain generation in computer graphics.

## Key Terminology
- **Voronoi Cell**: Convex polygonal region enclosing all points closer to one designated seed site than to any other site
- **Delaunay Triangulation**: Dual planar mesh connecting neighboring Voronoi sites such that every triangle's circumcircle contains no other sites
- **Empty Circumcircle Property**: Defining Delaunay criterion prohibiting any sample vertex from falling inside the circumscribed circle of a mesh triangle
- **Geometric Duality**: Exact one-to-one correspondence swapping Voronoi vertices/edges with Delaunay triangles/edges
- **Fortune's Algorithm**: Optimal O(n log n) parabolic beach-line sweep algorithm constructing planar Voronoi diagrams
- **Medial Axis**: Skeleton graph of equidistant Voronoi boundaries used in shape analysis and maximum-clearance robot navigation

## References & Further Exploration
- [[Planar Graphs, Kuratowski's Theorem, and Four-Coloring]]
- [[Finite Element Method and Weak Formulations]]
- [[Graph Theory - Minimum Spanning Trees (Kruskal and Prim) and Flow Networks]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
