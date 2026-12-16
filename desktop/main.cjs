const {app, BrowserWindow, protocol, net, shell, dialog, Menu} = require('electron')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const admin=require('./package.json').name==='nikita-horror-admin'
const home='nikita://game/'
protocol.registerSchemesAsPrivileged([{scheme:'nikita',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}])
require('node:fs').mkdirSync(path.join(app.getPath('appData'),admin?'NikitaHorror-Admin':'NikitaHorror'),{recursive:true})
app.setPath('userData',path.join(app.getPath('appData'),admin?'NikitaHorror-Admin':'NikitaHorror'))
app.commandLine.appendSwitch('disable-http-cache')
let win
if(!app.requestSingleInstanceLock())app.quit()
else {
 app.on('second-instance',()=>{if(win&&!win.isDestroyed()){if(win.isMinimized())win.restore();win.show();win.focus();}})
 app.on('window-all-closed',()=>app.quit())
 app.whenReady().then(async()=>{
  protocol.handle('nikita',request=>{
   const url=new URL(request.url)
   let file;try{file=decodeURIComponent(url.pathname).slice(1)||'index.html'}catch{return new Response('',{status:400})}
   if(url.host!=='game'||!/^([\w .-]+\/)*[\w .-]+$/u.test(file)||file.split('/').some(s=>s.startsWith('.')))return new Response('',{status:404})
   return net.fetch(pathToFileURL(path.join(__dirname,'game',file)).href)
  })
  Menu.setApplicationMenu(null)
  win=new BrowserWindow({title:'NIKITA HORROR',width:1280,height:720,minWidth:800,minHeight:480,backgroundColor:'#0e1518',webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,devTools:false}})
  const wc=win.webContents
  wc.session.setPermissionRequestHandler((_wc,_permission,answer)=>answer(_permission==='pointerLock'||_permission==='fullscreen'))
  wc.session.on('will-download',(event,item,source)=>{
    if(source===wc&&item.getURL().startsWith('blob:')&&item.getFilename()==='Nikita-save.json'&&item.getMimeType()==='application/json')return
    event.preventDefault()
  })
  win.on('page-title-updated',e=>e.preventDefault())
  win.setTitle(admin?'NIKITA HORROR 23 — ADMIN   |   F8':'NIKITA HORROR 23')
  win.on('unresponsive',async()=>{
   const result=await dialog.showMessageBox(win,{message:'Игра не отвечает',buttons:['Подождать','Перезагрузить']})
   if(result.response===1&&!wc.isDestroyed())wc.reloadIgnoringCache()
  })
  wc.on('render-process-gone',(_,details)=>{
   if(!win.isDestroyed()&&details.reason!=='clean-exit'){
    dialog.showErrorBox('NIKITA HORROR','Сбой окна игры. '+details.reason)
    win.destroy()
   }
  })
  wc.setWindowOpenHandler(({url})=>{
   if(url==='https://t.me/boshda')void shell.openExternal(url)
   return {action:'deny'}
  })
  wc.on('will-navigate',(e,url)=>{if(!url.startsWith(home))e.preventDefault()})
  wc.on('before-input-event',(event,key)=>{
   if(key.type==='keyDown'&&key.key==='F5'&&!key.isAutoRepeat){event.preventDefault();wc.reloadIgnoringCache()}
   if(key.type==='keyDown'&&key.key==='F11'&&!key.isAutoRepeat){
    event.preventDefault()
    win.setFullScreen(!win.isFullScreen())
   }
  })
  win.maximize()
  await win.loadURL(home)
 }).catch(error=>{dialog.showErrorBox('NIKITA HORROR',String(error));app.quit()})
}
