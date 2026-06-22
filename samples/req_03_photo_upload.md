# Requirement 03: Avatar Image Upload & Processing

## User Story
As a registered member, I want to upload a profile picture and crop it into a square frame directly on the website, so that my comments and public forum profile display a high-resolution, correctly centered avatar.

## Acceptance Criteria
1. **Upload Constraints**:
   - Accepts JPG, PNG, and WebP image formats only.
   - Rejects images larger than 5 Megabytes (MB). Show alert "File exceeds size limit of 5MB".
   - Drag-and-drop zone must support hover highlights when files are dragged over the target zone.
2. **Crop Tool UI**:
   - Upon upload, open an inline modal displaying the image with a square aspect ratio cropper box (1:1 aspect ratio constraint).
   - The user must be able to resize, rotate (90-degree steps), and drag the cropper boundary.
   - Clicking "Save Avatar" processes the crop client-side and uploads the cropped image.
3. **Storage & Performance**:
   - The cropped output image must be resized to exactly 400x400 pixels at 85% compression quality before database upload to optimize network bandwidth.
   - Display a preview of the cropped avatar immediately upon successful upload.
