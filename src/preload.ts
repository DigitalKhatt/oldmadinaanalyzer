// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from 'electron';


let win = window as any

win.filesystem = {
     getAppPath: () => ipcRenderer.invoke('getAppPath'),
}