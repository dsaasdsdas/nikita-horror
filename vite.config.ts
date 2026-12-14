import {createHash} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'
import {join,relative,sep} from 'node:path'

function integrity(dir:string,table:Record<string,string>={}){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const path=join(dir,entry.name)
    if(entry.isDirectory())integrity(path,table)
    else if(entry.isFile()&&!entry.name.endsWith('.txt')){
      table[relative('public',path).split(sep).join('/')]='sha256-'+createHash('sha256').update(readFileSync(path)).digest('base64')
    }
  }
  return table
}

import { defineConfig } from 'vite'

export default defineConfig({
  plugins:[{
    name:'offline-files',
    generateBundle(_,bundle){
      const files=['./','./app-icon.png','./manifest.webmanifest',
        ...Object.keys(integrity('public/assets')),
        ...Object.keys(bundle).filter(f=>f.startsWith('assets/')&&!f.endsWith('.map'))]
      this.emitFile({type:'asset',fileName:'offline.json',source:JSON.stringify([...new Set(files)])})
    }
  }],
  define:{__ASSET_HASHES__:JSON.stringify(integrity('public/assets'))},
  server: {
    host: '0.0.0.0',
    allowedHosts: ['social-cobras-lay.loca.lt'],
  },
  build: {
    chunkSizeWarningLimit: 700,
  },
})
