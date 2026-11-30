var FOLDER_ID = "1Z6qR8E640iP2hmg4NCSnxrw4RlxlKPEu";
var WRITE_SECRET = "";

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getLatestFileByName(folder, name) {
  var it = folder.getFilesByName(name);
  var latest = null;
  while (it.hasNext()) {
    var f = it.next();
    if (!latest || f.getLastUpdated().getTime() > latest.getLastUpdated().getTime()) {
      latest = f;
    }
  }
  return latest;
}

function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var action = params.action || "health";
  try {
    if (action === "status") {
      var root = DriveApp.getFolderById(FOLDER_ID);
      var f = getLatestFileByName(root, "pipeline_status.json");
      if (!f) return jsonOut({ status: "idle", note: "pipeline_status.json not found" });
      return ContentService.createTextOutput(f.getBlob().getDataAsString())
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (action === "dataset") {
      var root = DriveApp.getFolderById(FOLDER_ID);
      var f = getLatestFileByName(root, "dataset_index.json");
      if (!f) return jsonOut({ ok: false, error: "dataset_index.json not found in root folder" });
      return ContentService.createTextOutput(f.getBlob().getDataAsString())
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (action === "image" && params.folderId && params.file) {
      var imgFolder = DriveApp.getFolderById(params.folderId);
      var f = getLatestFileByName(imgFolder, params.file);
      if (!f) return jsonOut({ ok: false, error: "Image not found: " + params.file });
      var blob = f.getBlob();
      var bytes = blob.getBytes();
      var fileId = f.getId();
      return jsonOut({
        ok: true,
        id: fileId,
        file: params.file,
        driveUrl: "https://drive.google.com/file/d/" + fileId + "/view",
        mime: blob.getContentType() || "image/jpeg",
        size: bytes.length,
        data: Utilities.base64Encode(bytes)
      });
    }
    return jsonOut({
      ok: true,
      service: "YOLO26 Dolphin Dataset GDrive Realtime API",
      folderId: FOLDER_ID,
      endpoints: ["?action=status", "?action=dataset", "?action=image&folderId=...&file=..."]
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (WRITE_SECRET && data.token !== WRITE_SECRET) {
      return jsonOut({ ok: false, error: "Unauthorized" });
    }
    var folder = DriveApp.getFolderById(FOLDER_ID);
    var name = data.filename || "bb_review_queue.md";
    var f = getLatestFileByName(folder, name);
    if (f) {
      f.setContent(data.markdown || "");
    } else {
      folder.createFile(name, data.markdown || "", MimeType.PLAIN_TEXT);
    }
    return jsonOut({ ok: true, filename: name });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
