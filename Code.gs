// Google Apps Script backend — results spreadsheet
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || "{}");
    var props = PropertiesService.getScriptProperties();
    var ssId = props.getProperty("SHEET_ID");
    if (!ssId) return json({ok:false,error:"SHEET_ID is not configured"});
    var ss = SpreadsheetApp.openById(ssId);
    var sh = ss.getSheetByName("Results") || ss.insertSheet("Results");
    if (sh.getLastRow() === 0) sh.appendRow(["Submitted At","Student Name","Roll Number","Paper ID","Paper Title","Score","Total","Answers JSON"]);
    if (data.action === "submit") {
      if (!data.name || !data.roll || !data.paperId) return json({ok:false,error:"Missing student details"});
      sh.appendRow([new Date(),data.name,data.roll,data.paperId,data.paperTitle||"",data.score,data.total,JSON.stringify(data.answers||[])]);
      return json({ok:true});
    }
    if (data.action === "admin") {
      var saved = props.getProperty("ADMIN_PASSWORD");
      if (!saved || data.password !== saved) return json({ok:false,error:"غلط ایڈمن پاس ورڈ"});
      var values = sh.getDataRange().getValues();
      var rows = values.slice(1).map(function(r){
        return [Utilities.formatDate(new Date(r[0]), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm"),r[1],r[2],r[4],String(r[5])+"/"+String(r[6])];
      });
      return json({ok:true,rows:rows});
    }
    return json({ok:false,error:"Unknown action"});
  } catch(err) { return json({ok:false,error:String(err)}); }
}
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}