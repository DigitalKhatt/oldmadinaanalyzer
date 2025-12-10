import { ipcMain, app } from 'electron';



export function addHandles(){  

     ipcMain.handle('getAppPath', (event, arg) => {
      
        const path = app.getAppPath()      

        return path;
    })
}