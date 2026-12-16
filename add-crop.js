// Run from the "final" folder:  node add-crop.js
const fs=require('fs'),p=require('path').join(__dirname,'mobile','ui.js');let s=fs.readFileSync(p,'utf8');
const R=[["ImagePicker.launchCameraAsync({quality:.6})","ImagePicker.launchCameraAsync({quality:.6,allowsEditing:!docs&&!multi,aspect:[1,1]})"],["ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.6})","ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.6,allowsEditing:!docs&&!multi,aspect:[1,1]})"]];
let ok=0,skip=0,bad=0;fs.writeFileSync(p+'.bak7',s);
for(const [a,b] of R){if(s.includes(b)){skip++;continue}if(!s.includes(a)){console.log('NOT FOUND:',a);bad++;continue}s=s.replace(a,()=>b);ok++}
fs.writeFileSync(p,s);console.log('patched:',ok,'| already done:',skip,'| problems:',bad);
