/* अकोला हमदर्द - साझा डेटा और हेडर/फ़ुटर */
const CATS={local:'अकोला',maha:'महाराष्ट्र',india:'देश',agri:'कृषि',sports:'खेल',edu:'शिक्षा',taq1:'पातुर',taq2:'बालापुर',taq3:'बार्सिटाकली',taq4:'अकोट',taq5:'मुर्तिजापुर',local2:'वाशिम',local3:'अमरावती'};
const ph=(t,c)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c||'#7a0f1a'}"/><stop offset="1" stop-color="#3f070e"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="640" cy="290" r="120" fill="#f5b800"/><text x="640" y="335" font-size="130" text-anchor="middle" fill="#7a0f1a" font-family="serif">ह</text><text x="640" y="560" font-size="54" text-anchor="middle" fill="#ffd54a" font-family="sans-serif">${t}</text></svg>`);
const H=36e5;
/* नमूना खबरें: असली खबरों से बदलें. ago = कितने घंटे पहले (तारीख-समय अपने आप बनता है) */
const SAMPLE=[
 {id:'n1',cat:'local',ago:1,title:'अकोला शहर में नई जलापूर्ति योजना का काम शुरू',subtitle:'पहले चरण में पाँच वार्ड शामिल, पुराने इलाकों में बिछेगी नई पाइपलाइन',rep:'अमित जाधव',cap:'नमूना फ़ोटो: जलापूर्ति योजना का निरीक्षण',body:'नगर निगम ने शहर के पुराने इलाकों में नई पाइपलाइन बिछाने का काम शुरू कर दिया है। अधिकारियों के अनुसार योजना पूरी होने पर नागरिकों को रोज़ाना नियमित पानी मिल सकेगा।\n\nपहले चरण में पाँच वार्ड शामिल किए गए हैं। काम के दौरान कुछ सड़कों पर आवाजाही प्रभावित रह सकती है, इसलिए नागरिकों से सहयोग की अपील की गई है।\n\nयोजना की अनुमानित अवधि आठ महीने बताई गई है। (यह नमूना विवरण है, यहाँ अपनी असली खबर लिखें।)'},
 {id:'n2',cat:'local',ago:5,title:'टावर चौक पर यातायात व्यवस्था में बदलाव',subtitle:'भीड़ कम करने के लिए एकतरफा यातायात, वैकल्पिक मार्ग तय',rep:'सुनीता पाटील',cap:'नमूना फ़ोटो',body:'पुलिस प्रशासन ने टावर चौक पर एकतरफा यातायात लागू किया है। नागरिकों से अपील है कि बताए गए वैकल्पिक मार्गों का उपयोग करें।\n\nनई व्यवस्था की समीक्षा एक सप्ताह बाद की जाएगी।'},
 {id:'n3',cat:'agri',ago:26,title:'अकोला मंडी में कपास के भाव में उतार-चढ़ाव',subtitle:'आवक बढ़ने से मामूली गिरावट, सोयाबीन स्थिर',rep:'राजेश देशमुख',cap:'नमूना फ़ोटो',body:'मंडी में आवक बढ़ने से कपास के भाव में मामूली गिरावट दर्ज हुई। किसान बेहतर दाम के लिए भंडारण पर विचार कर रहे हैं।\n\nकृषि विभाग ने किसानों को रबी की बुआई के लिए प्रमाणित बीज उपयोग करने की सलाह दी है।'},
 {id:'n4',cat:'maha',ago:30,title:'विदर्भ में सर्दी बढ़ी, तापमान और गिरने की संभावना',subtitle:'मौसम विभाग ने अगले तीन दिन के लिए जारी की सलाह',rep:'प्रिया कुलकर्णी',cap:'नमूना फ़ोटो',body:'मौसम विभाग के अनुसार अगले तीन दिनों में विदर्भ के कई जिलों में न्यूनतम तापमान में गिरावट आएगी। सुबह के समय हल्का कोहरा रह सकता है।'},
 {id:'n5',cat:'sports',ago:48,title:'जिला क्रिकेट प्रतियोगिता में अकोला की टीम फाइनल में',subtitle:'अंतिम ओवर में रोमांचक जीत, रविवार को खिताबी मुकाबला',rep:'अमित जाधव',cap:'नमूना फ़ोटो',body:'रोमांचक सेमीफाइनल में अकोला की टीम ने अंतिम ओवर में जीत दर्ज की। फाइनल रविवार को खेला जाएगा।'},
 {id:'n6',cat:'edu',ago:60,title:'विश्वविद्यालय की परीक्षाओं की समय-सारणी जारी',subtitle:'विद्यार्थी वेबसाइट पर देख सकते हैं केंद्र और समय',rep:'सुनीता पाटील',cap:'नमूना फ़ोटो',body:'सभी विद्यार्थी परीक्षा केंद्र और समय की जानकारी विश्वविद्यालय की वेबसाइट पर देख सकते हैं।'},
 {id:'n7',cat:'india',ago:72,title:'देश में डिजिटल भुगतान का नया रिकॉर्ड',subtitle:'इस महीने लेनदेन की संख्या सबसे अधिक',rep:'राजेश देशमुख',cap:'नमूना फ़ोटो',body:'आँकड़ों के अनुसार इस महीने यूपीआई लेनदेन की संख्या पिछले सभी महीनों से अधिक रही।'}
].map(n=>({...n,dt:new Date(Date.now()-n.ago*H).toISOString(),img:ph(CATS[n.cat])}));
let NEWS=SAMPLE;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* खबरें: एडमिन के ब्राउज़र में लोकल सूची, वरना posts.json, वरना नमूना */
async function loadNews(){
 let list=null,live=false;const C=window.AH_CONFIG||{};
 if(C.url&&C.key&&!C.url.includes('YOUR')){
  try{const r=await fetch(C.url+'/rest/v1/posts?select=*&published=eq.true&order=dt.desc&limit=100',{headers:{apikey:C.key,Authorization:'Bearer '+C.key}});if(r.ok){list=await r.json();live=true}}catch(e){}
 }
 if(!list){try{const r=await fetch('posts.json',{cache:'no-store'});if(r.ok)list=await r.json()}catch(e){}}
 if(Array.isArray(list)&&(list.length||live)){NEWS=list.filter(p=>p&&p.id&&p.title).map(p=>({...p,id:String(p.id).replace(/[^\w-]/g,''),cat:CATS[p.cat]?p.cat:'local',img:p.img||ph(CATS[p.cat]||'अकोला हमदर्द')})).sort((x,y)=>new Date(y.dt)-new Date(x.dt))}
 return NEWS}
const fd=i=>new Date(i).toLocaleDateString('hi-IN',{day:'numeric',month:'long',year:'numeric'});
const ft=i=>new Date(i).toLocaleTimeString('hi-IN',{hour:'2-digit',minute:'2-digit',hour12:true});
const card=n=>`<a class="card" href="news.html?id=${n.id}"><img src="${esc(n.img)}" alt="" loading="lazy"><div class="in"><span class="tag">${CATS[n.cat]}</span><h3>${esc(n.title)}</h3><div class="meta">${fd(n.dt)}, ${ft(n.dt)}</div></div></a>`;
function chrome(active){
 document.getElementById('hdr').innerHTML=`<div class="top"><div class="wrap"><span id="today"></span><span>akolahamdardnewspaper@gmail.com</span></div></div>
 <header class="site"><div class="wrap"><div class="bar">
  <a class="logo" href="index.html" aria-label="अकोला हमदर्द"><img src="/akola-hamdrad-logo.png" alt="akola hamdard logo"/></a>
  <button class="btn" id="menu" aria-expanded="false" aria-controls="nav">मेनू</button></div>
  <nav id="nav" aria-label="मुख्य मेनू"><ul>
   <li><a href="index.html" class="${active==='home'?'on':''}">मुख्यपृष्ठ</a></li>
   <li><a href="latest.html" class="${active==='latest'?'on':''}">सभी खबरें</a></li><li><a href="index.html#about">हमारे बारे में</a></li>
   <li><a href="index.html#vision">विज़न-मिशन</a></li><li><a href="index.html#team">टीम</a></li>
   <li><a href="index.html#contact">संपर्क</a></li><li><a href="news.html" class="${active==='news'?'on':''}">समाचार पेज</a></li></ul></nav></div></header>
 <div class="ticker"><strong>ताज़ा खबर</strong><div><p>${NEWS.slice(0,6).map(n=>esc(n.title)).join('   ◆   ')}</p></div></div>`;
 document.getElementById('ftr').innerHTML=`<footer class="site"><div class="wrap"><div class="fg">
  <div><h3>अकोला हमदर्द</h3><p>अकोला की खबरें, अकोला की ज़ुबानी। सच, निष्पक्षता और जनसेवा हमारी पहचान है।</p></div>
  <div>

    <ul class="social-icons">
 
          <li>
            <a href="https://chat.whatsapp.com/KeMhCm5PbJaDE7nybOMsmr?s=sh&p=a&iam=2" class="whatsapp" target="_blank" aria-label="WhatsApp">
                <i class="fab fa-whatsapp"></i>
            </a>
        </li>
        <li>
            <a href="https://www.youtube.com/@aaptaknews247" class="youtube" target="_blank" aria-label="YouTube">
                <i class="fab fa-youtube"></i>
            </a>
        </li>

       <li>
            <a href="https://chat.whatsapp.com/KeMhCm5PbJaDE7nybOMsmr?s=sh&p=a&iam=2" class="instagram" target="_blank" aria-label="Instagram">
                <i class="fab fa-instagram"></i>
            </a>
        </li>
              <li>
            <a href="https://chat.whatsapp.com/KeMhCm5PbJaDE7nybOMsmr?s=sh&p=a&iam=2" class="facebook" target="_blank" aria-label="Facebook">
                <i class="fab fa-facebook-f"></i>
            </a>
        </li>
        
 </ul>

</div>


  <div><h3>जल्दी जाएँ</h3><ul><li><a href="index.html#about">हमारे बारे में</a></li><li><a href="index.html#team">टीम</a></li><li><a href="index.html#contact">संपर्क</a></li><li><a href="index.html#address">पता</a></li></ul></div>
  </div><div class="copy">© ${new Date().getFullYear()} अकोला हमदर्द। सर्वाधिकार सुरक्षित।</div></div></footer>`;
 document.getElementById('today').textContent=new Date().toLocaleDateString('hi-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const m=document.getElementById('menu'),nv=document.getElementById('nav');
 m.onclick=()=>{const o=nv.classList.toggle('open');m.setAttribute('aria-expanded',o)};
}
