// Generate the large model used by ViewerInteractionTests without private CAD files.
const fs = require('node:fs');
const path = require('node:path');
require('rhino3dm')().then(rhino => {
  const model = new rhino.File3dm();
  const objects = model.objects();
  const attr = new rhino.ObjectAttributes();
  for (let i = 0; i < 1350; i++) {
    attr.name = 'Grid ' + String(i + 1).padStart(4, '0');
    objects.addPoint([i % 45, Math.floor(i / 45), i % 7], attr);
  }
  const dir = path.join(__dirname, '..', 'dist');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'qa-selection-grid.3dm'), model.toByteArray());
  attr.delete();
  model.delete();
}).catch(error => { console.error(error); process.exitCode = 1; });
