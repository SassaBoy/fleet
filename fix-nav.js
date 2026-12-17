// Run from the "final" folder:  node fix-nav.js
const fs=require('fs'),p=require('path').join(__dirname,'mobile','App.js');let s=fs.readFileSync(p,'utf8');const crlf=s.includes('\r\n');s=s.replace(/\r\n/g,'\n');fs.writeFileSync(p+'.bak11',fs.readFileSync(p,'utf8'));
let ok=0,skip=0,bad=0;
const all=(a,b)=>{if(s.includes(b)){skip++;return}if(!s.includes(a)){console.log('NOT FOUND:',a.slice(0,70));bad++;return}s=s.split(a).join(b);ok++};
all("function Tabs({user}){","const tabReset=({navigation,route})=>({tabPress:e=>{try{const r=navigation.getState().routes.find(x=>x.key===route.key),st=r&&r.state;if(st&&st.index>0){e.preventDefault();navigation.navigate(route.name,{screen:st.routes[0].name})}}catch(x){}}});\nfunction Tabs({user}){");
all('<Tab.Screen name="Fleet" component={FleetStack}/>','<Tab.Screen name="Fleet" component={FleetStack} listeners={tabReset}/>');
all('<Tab.Screen name="Home" component={DriverStack}/>','<Tab.Screen name="Home" component={DriverStack} listeners={tabReset}/>');
all('<Tab.Screen name="Account" component={AccountStack}/>','<Tab.Screen name="Account" component={AccountStack} listeners={tabReset}/>');
all('<Tab.Screen name="Companies" component={Admin}/><Tab.Screen name="Account" component={Account}/>','<Tab.Screen name="Companies" component={Admin}/><Tab.Screen name="Account" component={AccountStack} listeners={tabReset}/>');
all('<Stack.Screen name="Module" component={Module} options={{headerShown:false}}/>','<Stack.Screen name="Module" component={Module} getId={({params})=>params&&params.k} options={{headerShown:false}}/>');
fs.writeFileSync(p,crlf?s.replace(/\n/g,'\r\n'):s);console.log('patched:',ok,'| already done:',skip,'| problems:',bad);
