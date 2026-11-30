# YOLO26 Chinese White Dolphin Dataset — Realtime GitHub Pages Viewer

Live viewer: https://ywhenry88.github.io/yolo26-dolphin-dataset-viewer/

## Features
- **Realtime Google Drive Sync**: Polls `pipeline_status.json` every 30s and loads `dataset_index.json` directly from Google Drive (`YOLO26_Dolphin_Dataset`), automatically reflecting new 2-hour batches.
- **Full-Size 1920x1080 Google Drive Images**: Streams native `1920x1080` original JPEGs from Google Drive in the Lightbox with background prev/next prefetching and a direct **Open Original 1920x1080 on GDrive** link.
- **1-Click LLM Review Queue**: Flag missed dolphins, clipped boxes, or draw custom YOLO bounding boxes and save directly to `bb_review_queue.md` on Google Drive.

## One-Time Apps Script Backend Update
1. Open your Google Apps Script project (`script.google.com`).
2. Replace `Code.gs` with [`apps_script/Code.gs`](./apps_script/Code.gs).
3. Click **Deploy -> Manage deployments -> Edit -> Version: New version -> Deploy** (`Execute as: Me`, `Who has access: Anyone`).
