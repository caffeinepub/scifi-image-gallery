# SciFi Image Gallery

## Current State
New project with no existing application files.

## Requested Changes (Diff)

### Add
- Public image gallery page (no login required)
- Image upload feature (drag-and-drop + file picker)
- Display uploaded images in a grid layout
- Sci-fi / futuristic UI theme
- Image title/caption input on upload
- Click to view full-size image
- Delete uploaded images

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Use blob-storage component for image upload and retrieval
2. Backend: store image metadata (title, blob ID, timestamp) in stable memory
3. Backend: expose APIs to list images, add image metadata, delete image
4. Frontend: sci-fi themed gallery with grid layout
5. Frontend: upload modal with drag-and-drop
6. Frontend: lightbox for full-size image view
