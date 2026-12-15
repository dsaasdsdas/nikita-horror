"""After npm ci and VITE_ADMIN=1 npm run build, run python desktop/build.py."""
from pathlib import Path
import sys,json
import urllib.request,hashlib,zipfile,shutil,tempfile
name='electron-v41.0.2-win32-x64.zip'
with tempfile.TemporaryDirectory() as tmp:
    root=Path(tmp)/'Nikita20'
    archive=Path(tmp)/name
    urllib.request.urlretrieve('https://github.com/electron/electron/releases/download/v41.0.2/'+name,archive)
    if hashlib.sha256(archive.read_bytes()).hexdigest()!='dcd36396a606a5ae2f5651b4ee6bb463a624dbf15f786eda57cee2cc361c138c':raise ValueError('Electron checksum mismatch')
    with zipfile.ZipFile(archive) as z:z.extractall(root)
    archive.unlink()
    (root/'electron.exe').rename(root/'NIKITA-Admin.exe')
    (root/'resources/default_app.asar').unlink()
    app=root/'resources/app'
    shutil.copytree('dist',app/'game')
    for f in ['main.cjs','package.json']:shutil.copy('desktop/'+f,app)
    shutil.copy('desktop/README.txt',root)
    shutil.copy('desktop/UPDATE.cmd',tmp)
    player='--player' in sys.argv
    if player:
        (root/'NIKITA-Admin.exe').rename(root/'NIKITA.exe')
        config=app/'package.json'
        data=json.loads(config.read_text())
        data.update(name='nikita-horror',productName='NIKITA HORROR')
        config.write_text(json.dumps(data))
        for path in [root/'README.txt',Path(tmp)/'UPDATE.cmd']:
            text=path.read_text().replace('NIKITA-Admin.exe','NIKITA.exe').replace('F8 открывает админку, ','').replace('nikita-horror','nikita-horror-player')
            path.write_text(text, newline='\r\n')
    shutil.make_archive('NIKITA-x64' if player else 'NIKITA-Admin-x64','zip',tmp)
