---
title: "Matchmoving, Camera Tracking, and Photogrammetry"
tags:
  - matchmoving
  - camera-tracking
  - photogrammetry
  - vfx
  - 3d-graphics
related:
  - "[[Visual Effects, Compositing, and Motion Capture]]"
  - "[[3D Computer Graphics, Shaders, and Ray Tracing]]"
  - "[[Chroma Key, Green Screen, and Rotoscoping]]"
created: 2026-12-22
updated: 2026-12-22
---

# Matchmoving, Camera Tracking, and Photogrammetry

## Overview
For computer-generated creatures, buildings, or explosions to look physically anchored inside live-action footage, virtual 3D cameras must replicate the exact trajectory, focal length, and lens distortion of the real-world camera. Matchmoving and photogrammetry bridge physical sets and 3D software.

## Core Mechanics & Foundations
**Matchmoving** (3D camera tracking) analyzes high-contrast features or **tracking markers** across sequential video frames to solve the camera's 3D position, rotation, and field of view over time. Accurate solves depend on recording **lens grids**—charts photographed at every focal length used on set—to map barrel or pincushion **lens distortion**. Complementing camera tracking, **photogrammetry** and **LiDAR scanning** capture hundreds of overlapping photographs or laser point clouds of physical sets, generating exact 3D geometry and textures for lighting and shadow-catching.

## Modern Applications & Advanced Significance
Automated optical-flow trackers, inertial camera metadata (recording focus, iris, and zoom per frame), and neural radiance fields (**NeRFs**) / **Gaussian splatting** accelerate set reconstruction. On virtual production stages, real-time optical trackers (like Mo-Sys or Stype) stream live camera coordinates directly into Unreal Engine at 60+ frames per second.

## Real-World Impact & Systems
Without sub-pixel matchmoving and accurate LiDAR geometry, CGI elements visibly 'swim' or slide across live-action plates, instantly breaking audience immersion.

## Key Terminology
- **Matchmoving**: Reconstructing a physical camera's 3D movement and lens properties inside computer graphics software.
- **LiDAR scan**: Laser-based spatial scanning that captures millimeter-accurate 3D point clouds of real sets.
- **Photogrammetry**: Deriving textured 3D meshes from overlapping multi-angle photographs of an object or environment.
- **Lens grid**: A checkerboard pattern filmed with production lenses to measure and remove optical distortion.
- **Plate**: The raw live-action footage onto which visual effects elements are composited.

## References & Further Exploration
- [[Visual Effects, Compositing, and Motion Capture]]
- [[3D Computer Graphics, Shaders, and Ray Tracing]]
- [[Chroma Key, Green Screen, and Rotoscoping]]
