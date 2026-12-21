/* Shared store. Keep the legacy key unchanged to preserve existing learning data. */
(function(){'use strict';
const KEY='fairyLearningProfiles_v1', NAME='fairyChildName', ROLE='fairyActiveRole';
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch(_){return {}}}
function write(x){localStorage.setItem(KEY,JSON.stringify(x))}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function entries(){return Object.entries(read()).map(([key,profile])=>({key,profile:profile||{}}))}
function current(){const n=(localStorage.getItem(NAME)||'').trim().toLocaleLowerCase('vi'),r=localStorage.getItem(ROLE)||'';return n&&r?n+'::'+r:''}
function setCurrent(k){const p=read()[k];if(!p)return false;localStorage.setItem(NAME,p.name||'');localStorage.setItem(ROLE,p.role||'');return true}
function backup(){const data={app:'TheGioiThanTien',formatVersion:1,createdAt:new Date().toISOString(),profiles:read(),childName:localStorage.getItem(NAME)||'',activeRole:localStorage.getItem(ROLE)||''};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='sao-luu-the-gioi-than-tien-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function restore(file){return file.text().then(t=>{const d=JSON.parse(t);if(!d.profiles||typeof d.profiles!=='object'||Array.isArray(d.profiles))throw Error('Tệp sao lưu không đúng định dạng');const old=read();const merged=Object.assign({},d.profiles,old);write(merged);if(d.childName)localStorage.setItem(NAME,d.childName);if(d.activeRole)localStorage.setItem(ROLE,d.activeRole);return Object.keys(merged).length})}
window.FairyStore={KEY,read,write,entries,current,setCurrent,esc,backup,restore};})();
