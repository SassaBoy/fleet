// Run from the "final" folder:  node fix-filedoc.js
const fs=require('fs'),path=require('path');
const p=path.join(__dirname,'backend','server.js');
let s=fs.readFileSync(p,'utf8');
if(s.includes('const FileDoc=')){console.log('FileDoc already exists. Nothing to do.');process.exit(0)}
const anchor="app.post('/api/upload64'";
if(!s.includes(anchor)){console.log("Could not find the upload64 route. Run node patch-fix.js first, then this.");process.exit(1)}
fs.writeFileSync(p+'.bak2',s);
const add=`const FileDoc=mongoose.model('FileDoc',new S({name:{type:String,unique:true},companyId:S.Types.ObjectId,mime:String,data:Buffer},{timestamps:true}));
app.get('/api/files/:name',auth,async(q,s,next)=>{try{const n=path.basename(q.params.name);if(q.u.role!=='superadmin'&&!n.startsWith(String(q.u.companyId)+'_'))return s.status(403).json({error:'You cannot open this file.'});const f=await FileDoc.findOne({name:n});if(!f)return next();s.setHeader('Content-Type',f.mime||'application/octet-stream');s.send(f.data)}catch(e){next(e)}});
`;
s=s.replace(anchor,()=>add+anchor);
fs.writeFileSync(p,s);
console.log('Done. FileDoc model added. Now restart the backend: cd backend && npm start');
