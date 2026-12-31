'use strict';
(()=>{
const $=id=>document.getElementById(id), ui={tools:$('tools'), list:$('list'), opt:$('options'), input:$('input'), save:$('save')};
const tools={
 merge:{badge:'01',name:'دمج PDF',file:'Merged',hint:'ضيف ملفين أو أكتر. رتّب الملفات قبل الدمج.',help:'بيطلع PDF واحد؛ صفحات كل ملف بتفضل بترتيبها.'},
 split:{badge:'02',name:'تقسيم واستخراج',file:'Extracted',hint:'ضيف PDF واحد واكتب أرقام الصفحات أو النطاقات.',help:'اختار ملف واحد لكل الصفحات المحددة، أو ZIP فيه PDF لكل مجموعة.'},
 organize:{badge:'03',name:'ترتيب وحذف',file:'Organized',hint:'ضيف PDF واحد. افتح الصور المصغّرة واسحب الصفحات أو قدّمها واحذف اللي مش عايزه.',help:'بيحفظ ترتيب القائمة بس. الملف الأصلي ما بيتغيّرش.'},
 rotate:{badge:'04',name:'تدوير الصفحات',file:'Rotated',hint:'ضيف PDF واحد. لفّ صفحة لوحدها أو كل الصفحات.',help:'الدوران ٩٠ درجة في كل ضغطة. مفيش إعادة تصوير للصفحات.'},
 images:{badge:'05',name:'صور إلى PDF',file:'Images',hint:'ادمج لحد ٥٠ صورة JPG أو PNG أو WebP. كل صورة هتكون صفحة A4، ودوس «معاينة» على أي صورة تشوفها كبيرة قبل الحفظ.',help:'الصورة بتتحط كاملة، والشفافية بتظهر على أرضية بيضا.'},
 compress:{badge:'06',name:'تقليل الحجم',file:'Smaller',hint:'ضيف PDF واحد وشوف لو فيه نسخة أخف.',help:'التهيئة لا تقلل جودة الصور. خيار JPEG يقلل جودة بعض الصور من غير تحويل النص لصورة. مش كل ملف هيصغر.'},
 watermark:{badge:'07',name:'علامة مائية',file:'Watermarked',hint:'حط علامة مائية نصية فوق الصفحات اللي تختارها.',help:'تدعم العربي والإنجليزي. العلامة جزء مرسوم فوق الصفحة؛ نص الـPDF الأصلي يفضل قابل للتحديد.'},
 number:{badge:'08',name:'ترقيم الصفحات',file:'Numbered',hint:'ضيف أرقام للصفحات، وحدد بداية الترقيم ومكانه.',help:'الترقيم يبدأ بالرقم اللي تكتبه ويزيد حسب ترتيب الصفحات في الملف.'},
 crop:{badge:'09',name:'قص الهوامش',file:'Cropped',hint:'قص الهوامش بمقاس ثابت بالملّيمتر على الصفحات المختارة.',help:'القص يخبّي الجزء خارج الإطار بس، ما يمسحهوش. ما تستخدموش لإخفاء بيانات حساسة.'},
 render:{badge:'10',name:'PDF إلى صور',file:'PDF-Images',hint:'حوّل الصفحات اللي تختارها لصور PNG أو JPG داخل ZIP.',help:'لحد ٤٠ صفحة في المرة. الصفحات بتخرج كصور، مش كنص قابل للتحديد. التعليقات التفاعلية مش ضمن الصور.'},
 mix:{badge:'11',name:'دمج بالتبادل',file:'Alternating',hint:'ضيف ملفين PDF. الصفحات بتتناوب: الأولى من ملف ١، الأولى من ملف ٢، وهكذا.',help:'رتّب الملفين قبل الحفظ. أي صفحات زيادة من الملف الأطول بتتحط في الآخر.'},
 blanks:{badge:'12',name:'إضافة ورق فاضي',file:'With-Blank-Pages',hint:'ضيف صفحات فاضية قبل البداية أو بعد صفحات تختارها.',help:'الصفحة المضافة بنفس المقاس المرئي للصفحة المرجعية؛ الأصل ما بيتغيرش.'},
 paper:{badge:'13',name:'توحيد مقاس الورق',file:'Uniform-Paper',hint:'حط كل صفحة على ورق بمقاس موحّد، من غير قص أو تمديد.',help:'بيحتفظ بالنص القابل للتحديد في المحتوى العادي. الروابط والتعليقات والنماذج مش ضمن النسخة الجديدة.'},
 nup:{badge:'14',name:'صفحات في ورقة',file:'Handout',hint:'رتّب صفحتين أو أربع جنب بعض على كل ورقة للمراجعة والطباعة.',help:'كل صفحة بتصغر على قد مكانها من غير قص. ترتيب القراءة من اليمين أو الشمال، من أعلى لأسفل. الروابط والتعليقات مش ضمن النسخة الجديدة.'},
 text:{badge:'15',name:'استخراج النص',file:'Extracted-Text',hint:'نزّل نص الصفحات في ملف TXT، لو النص موجود فعلًا داخل الـPDF.',help:'دي مش OCR. الصور الممسوحة من غير طبقة نص مش هتتحول لكلام. الجداول واتجاه الأعمدة ممكن يحتاجوا مراجعة.'},
 meta:{badge:'16',name:'بيانات المستند',file:'Document-Info',hint:'عدّل العنوان واسم المؤلف والموضوع في بيانات الملف.',help:'التعديل في خصائص المستند، مش في الكلام المكتوب على الصفحات. الحقول الفاضية بتفضل زي ما كانت. ده مش حذف بيانات شخصية.'},
 ocr:{badge:'17',name:'قراءة الصور OCR',file:'OCR-Text',hint:'ضيف PDF ممسوح أو صورة JPG/PNG/WebP، واختار لغة النص.',help:'عربي وإنجليزي. بيطلع TXT، مش PDF قابل للبحث. راجع النص خصوصًا الصور المائلة والأرقام والتنسيق.'},
 booklet:{badge:'18',name:'ترتيب كتيّب للطباعة',file:'Booklet',hint:'رتّب الصفحات في ملف PDF فيه صفحتين على كل وجه، للطي بعد الطباعة.',help:'اختار اتجاه التجليد. اطبع بالحجم الفعلي على الوجهين واقلب على الحافة القصيرة، وجرّب أول ورقة قبل طباعة الكل.'},
 batches:{badge:'19',name:'تقسيم على دفعات',file:'PDF-Batches',hint:'قسّم PDF تلقائيًا كل عدد ثابت من الصفحات.',help:'الناتج ZIP بملفات مرقمة حسب ترتيب صفحات الأصل. آخر دفعة ممكن تكون أقصر.'},
 note:{badge:'20',name:'ملاحظة مرئية',file:'Reviewed',hint:'ضيف تعليق عربي أو إنجليزي ظاهر على الصفحات اللي تحددها.',help:'الملاحظة مرسومة في النسخة الجديدة؛ مش تعليق قابل للتعديل. ممكن تغطي النص تحتها بصريًا، لكنها لا تحذفه ولا تخفي البيانات بأمان.'},
 scan:{badge:'21',name:'تنضيف السكانر',file:'Cleaned-Scan',hint:'ظبّط ميل صورة أو صفحات PDF ممسوحة وحسّن الخلفية.',help:'يطلع PDF جديد للصفحات المختارة كصور، مش نص. جرّب الوضع الملون للأختام والصور، وراجع الهوامش والتفاصيل قبل الاعتماد.'},
 searchable:{badge:'22',name:'PDF قابل للبحث',file:'Searchable-Scan',hint:'ضيف طبقة نص مخفية فوق الصفحات الممسوحة، من غير إعادة تصوير الأصل.',help:'الـPDF الناتج يحتفظ بترتيب وشكل كل الصفحات. نتخطّى الصفحات اللي فيها نص قابل للاستخراج. ابحث في Chrome بـ Ctrl+F. راجع الأسماء والأرقام؛ طريقة النسخ ممكن تختلف في القارئات التانية.'},
 compare:{badge:'23',name:'مقارنة ملفين PDF',file:'Comparison',hint:'ضيف نسختين. قارن نفس رقم الصفحة في الملفين، حسب الترتيب.',help:'ينزّل تقرير HTML أوفلاين: فرق الصورة وفرق النص المستخرج منفصلين. الصفحات الممسوحة من غير نص تتقارن بصريًا بس. افتح التقرير في Chrome.'},
 pdfword:{badge:'24',name:'PDF إلى Word قابل للتعديل',file:'PDF-to-Word',hint:'حوّل النص والجداول البسيطة في PDF لمستند DOCX تقدر تعدّله.',help:'إعادة بناء تقريبية لصفحة بعمود واحد. بتستخرج النص الأصلي إن أمكن؛ الصفحة المصوّرة تُقرأ بـOCR. الصور والرسومات والأعمدة المركبة مش بتتنقل.'},
 imageword:{badge:'25',name:'صورة إلى Word قابل للتعديل',file:'Image-to-Word',hint:'اقرأ النص المطبوع في صورة JPG أو PNG أو WebP وطلّعه في ملف DOCX.',help:'بتعيد بناء نص قابل للتعديل وأبسط الجداول ذات الحدود الواضحة. استخدم صورة مستقيمة وواضحة، وراجع اللغة والأرقام والتنسيق. مش صورة ملزوقة جوه Word.'}
};
let current='merge', busy=false, serial=0, dragged=null;
const states=Object.fromEntries(Object.entries(tools).map(([id,t])=>[id,{files:[],rows:[],name:t.file,range:'',splitMode:'one',orientation:'auto',imageQuality:'high',compression:'structure',inMsg:'',outMsg:'',inWarn:false,outWarn:false,mark:'',markPosition:'diagonal',tone:'soft',first:'1',numberPosition:'bottom-center',numerals:'western',top:'0',right:'0',bottom:'0',left:'0',format:'png',detail:'144',insertWhere:'after',blankCount:'1',paperSize:'a4',paperDirection:'portrait',sheetCount:'2',sheetFlow:'rtl',margin:'8',docTitle:'',docAuthor:'',docSubject:'',ocrLang:'ara',ocrLayout:'block',binding:'rtl',chunk:'5',note:'',notePlace:'bottom',scanPalette:'color',deskew:'auto',manualAngle:'0',visual:false,thumbGroup:0,compareMode:'both'}]));
const st=()=>states[current], countFmt=new Intl.NumberFormat('ar-EG'), fmt=x=>countFmt.format(x), MiB=1024**2, MAX_BYTES=80*MiB, IMAGE_BYTES=400*MiB, MAX_FILES=50, MAX_PAGES=250, DRAW_LIMIT=60e6;
const isPages=()=>current==='organize'||current==='rotate'; const canMany=()=>['merge','images','mix','compare'].includes(current);
const lib=window.PDFLib;const {PDFDocument,PDFName,PDFDict,PDFRawStream,degrees}=lib||{};
const el=(type,text,cls)=>{const a=document.createElement(type);if(text!==undefined)a.textContent=text;if(cls)a.className=cls;return a;};
function inputMessage(text,error=false){st().inMsg=text;st().inWarn=error;syncMessages()}
function outMessage(text,error=false){st().outMsg=text;st().outWarn=error;syncMessages()}
function syncMessages(){for(const [id,txt,err] of [['input-status',st().inMsg,st().inWarn],['out-status',st().outMsg,st().outWarn]]){$(id).textContent=txt;$(id).classList.toggle('warn',err);}}
function statusBtn(){ui.save.disabled=!lib||busy||!st().files.length||(['merge','mix','compare'].includes(current)&&st().files.length<2)||(isPages()&&!st().rows.length);$('pick').disabled=!lib||busy;ui.save.textContent=busy?'استنى شوية…':'احفظ النتيجة ↓';$('filename').disabled=busy; ui.opt.querySelectorAll('select,input').forEach(x=>x.disabled=busy);ui.tools.querySelectorAll('button').forEach(x=>x.disabled=busy); $('tool-search').disabled=busy;$('clear-job').disabled=busy||!Object.values(states).some(x=>x.files.length);$('rotate-all').disabled=busy||!st().rows.length;$('reset-order').disabled=busy||!st().files.length;}
function option(id,label,value,choices,onChange,opts={},parent=ui.opt){const d=el('div'),l=el('label',label);l.htmlFor=id;
 const control=el(choices?'select':'input');control.id=id;
 if(choices){ for(const [v,t] of choices){const o=el('option',t);o.value=v;control.append(o);}}
 else{control.dir=opts.dir||'ltr';control.maxLength=opts.max||1000;control.placeholder=opts.placeholder||'';control.inputMode=opts.inputMode||'text';control.autocomplete='off';}
 control.value=value;control.addEventListener(choices?'change':'input',()=>{onChange(control.value);outMessage('');});d.append(l,control);parent.append(d);}
function settings(){const s=st();ui.opt.replaceChildren();
 if(current==='split'){option('range','الصفحات المطلوبة',s.range,null,x=>s.range=x,{placeholder:'1-3, 5, 7-9'});option('splitMode','احفظهم إزاي؟',s.splitMode,[['one','PDF واحد بالترتيب المكتوب'],['separate','PDF لكل مجموعة جوه ZIP']],x=>s.splitMode=x);}
 if(current==='images'){option('orientation','اتجاه ورق A4',s.orientation,[['auto','تلقائي حسب الصورة'],['portrait','طولي'],['landscape','عرضي']],x=>s.orientation=x);option('imageQuality','جودة الصور',s.imageQuality,[['high','عالية'],['small','ملف أصغر']],x=>s.imageQuality=x);}
 if(current==='compress')option('compression','طريقة تقليل الحجم',s.compression,[['structure','تهيئة الملف بدون تقليل جودة الصور'],['jpeg','ضغط صور JPEG المناسبة داخل الملف']],x=>s.compression=x);
 if(['watermark','number','crop','render','paper','nup','text','booklet','note'].includes(current))option('range','الصفحات (سيبها فاضية للكل)',s.range,null,x=>s.range=x,{placeholder:'1-3, 5, 7-9'});
 if(current==='watermark'){
  option('mark','نص العلامة',s.mark,null,x=>s.mark=x,{dir:'auto',max:80,placeholder:'مثال: مسودة للمراجعة'});
  option('markPosition','المكان',s.markPosition,[['diagonal','مائل في المنتصف'],['center','أفقي في المنتصف'],['header','أعلى الصفحة']],x=>s.markPosition=x);
  option('tone','وضوح العلامة',s.tone,[['soft','خفيفة'],['medium','متوسطة'],['strong','واضحة']],x=>s.tone=x);
 }
 if(current==='number'){
  option('first','ابدأ الترقيم من',s.first,null,x=>s.first=x,{max:5,inputMode:'numeric'});
  option('numberPosition','المكان',s.numberPosition,[['bottom-center','أسفل، في المنتصف'],['bottom-right','أسفل، على اليمين'],['bottom-left','أسفل، على الشمال'],['top-center','أعلى، في المنتصف']],x=>s.numberPosition=x);
  option('numerals','شكل الأرقام',s.numerals,[['western','123'],['arabic','١٢٣']],x=>s.numerals=x);
 }
 if(current==='crop'){
  const grid=el('div',undefined,'field-grid');ui.opt.append(grid);
  for(const [key,label] of [['top','فوق (مم)'],['right','يمين (مم)'],['bottom','تحت (مم)'],['left','شمال (مم)']]) option(key,label,s[key],null,x=>s[key]=x,{max:7,inputMode:'decimal'},grid);
 }
 if(current==='blanks'){
  option('insertWhere','مكان الورق الفاضي',s.insertWhere,[['after','بعد الصفحات اللي أحددها'],['before','قبل أول صفحة']],x=>{s.insertWhere=x;settings();statusBtn();});
  if(s.insertWhere==='after')option('range','بعد الصفحات',s.range,null,x=>s.range=x,{placeholder:'1-3, 5'});
  option('blankCount','عدد الصفحات الفاضية لكل موضع (١ إلى ٥)',s.blankCount,null,x=>s.blankCount=x,{max:1,inputMode:'numeric'});
 }
 if(current==='paper'||current==='nup'){
  option('paperSize','المقاس',s.paperSize,[['a4','A4'],['a5','A5'],['letter','Letter']],x=>s.paperSize=x);
  option('paperDirection','اتجاه الورق',s.paperDirection,[['portrait','طولي'],['landscape','عرضي']],x=>s.paperDirection=x);
  option('margin','الهامش حول الورقة (مم)',s.margin,null,x=>s.margin=x,{max:5,inputMode:'decimal'});
  if(current==='nup'){
   option('sheetCount','الصفحات في الورقة الواحدة',s.sheetCount,[['2','صفحتين'],['4','أربع صفحات']],x=>s.sheetCount=x);
   option('sheetFlow','اتجاه ترتيب الصفحات',s.sheetFlow,[['rtl','ابدأ من اليمين'],['ltr','ابدأ من الشمال']],x=>s.sheetFlow=x);
  }
 }
 if(current==='ocr'||current==='searchable'){
  option('ocrLang','لغة النص',s.ocrLang,[['ara','العربي'],['eng','الإنجليزي'],['ara+eng','عربي وإنجليزي']],x=>s.ocrLang=x);
  option('ocrLayout','شكل الصفحة',s.ocrLayout,[['block','كتلة نص واضحة'],['auto','صفحة بتنسيق متنوع']],x=>s.ocrLayout=x);
  if(!s.files[0]||s.files[0].doc)option('range','صفحات PDF (حد أقصى ١٢ في المرة)',s.range,null,x=>s.range=x,{placeholder:'1-3, 5'});
 }
 if(current==='compare'){
  option('range','أرقام الصفحات في النسختين (حد أقصى ١٢)',s.range,null,x=>s.range=x,{placeholder:'1-3, 7'});
  option('compareMode','تفاصيل التقرير',s.compareMode,[['both','صور + مقتطفات النص المختلف'],['preview','صور ومؤشرات النص من غير مقتطفات'],['summary','ملخص الصفحات، من غير صور أو مقتطفات']],x=>s.compareMode=x);
 }
 if(current==='pdfword'||current==='imageword'){
  option('ocrLang','لغة OCR للصفحات المصوّرة',s.ocrLang,[['ara','العربي'],['eng','الإنجليزي'],['ara+eng','عربي وإنجليزي']],x=>s.ocrLang=x);
  if(current==='pdfword')option('range','الصفحات (حد أقصى ٦)',s.range,null,x=>s.range=x,{placeholder:'1-3, 5'});
 }
 if(current==='scan'){
  if(!s.files[0]||s.files[0].doc)option('range','الصفحات الممسوحة (حد أقصى ٢٠)',s.range,null,x=>s.range=x,{placeholder:'1-3, 5'});
  option('deskew','تصحيح الميل',s.deskew,[['auto','تلقائي لو فيه دليل كفاية'],['manual','زاوية يدوية'],['none','من غير تدوير']],x=>{s.deskew=x;settings();statusBtn();});
  if(s.deskew==='manual')option('manualAngle','الزاوية بالدرجات (من -٨ إلى +٨)',s.manualAngle,null,x=>s.manualAngle=x,{max:6,inputMode:'decimal'});
  option('scanPalette','تنظيف الخلفية',s.scanPalette,[['color','حافظ على الألوان'],['gray','رمادي عالي التباين'],['bw','أبيض وأسود للمطبوعات الواضحة']],x=>s.scanPalette=x);
 }
 if(current==='booklet'){
  option('paperSize','مقاس الورقة',s.paperSize,[['a4','A4'],['a5','A5'],['letter','Letter']],x=>s.paperSize=x);
  option('binding','اتجاه التجليد',s.binding,[['rtl','يمين (تصفّح عربي)'],['ltr','شمال (تصفّح إنجليزي)']],x=>s.binding=x);
  option('margin','الهامش (مم)',s.margin,null,x=>s.margin=x,{max:5,inputMode:'decimal'});
 }
 if(current==='batches')option('chunk','عدد الصفحات في كل ملف',s.chunk,null,x=>s.chunk=x,{max:3,inputMode:'numeric'});
 if(current==='note'){
  option('note','نص الملاحظة',s.note,null,x=>s.note=x,{dir:'auto',max:100,placeholder:'مثال: راجع تاريخ المستند'});
  option('notePlace','المكان',s.notePlace,[['bottom','أسفل الصفحة'],['top','أعلى الصفحة']],x=>s.notePlace=x);
 }
 if(current==='meta'){
  option('docTitle','العنوان الجديد',s.docTitle,null,x=>s.docTitle=x,{dir:'auto',max:140});
  option('docAuthor','المؤلف الجديد',s.docAuthor,null,x=>s.docAuthor=x,{dir:'auto',max:140});
  option('docSubject','الموضوع الجديد',s.docSubject,null,x=>s.docSubject=x,{dir:'auto',max:220});
 }
 if(current==='render'){
  option('format','صيغة الصور داخل ZIP',s.format,[['png','PNG'],['jpg','JPG (حجم أصغر)']],x=>s.format=x);
  option('detail','دقة التصيير (بكسل لكل بوصة من الصفحة)',s.detail,[['96','٩٦ (أخف)'],['144','١٤٤ (متوسطة)'],['216','٢١٦ (أوضح)']],x=>s.detail=x);
 }

}
const THUMB_BATCH=12;let thumbEpoch=0,thumbFile=null,thumbTask=null,thumbDoc=null,thumbPending=Promise.resolve();const thumbCache=new Map();
function dropThumbs(){thumbEpoch++;const t=thumbTask;thumbTask=null;thumbFile=null;thumbDoc=null;thumbCache.clear();if(t)t.destroy().catch(()=>{});}
function thumbCard(src){const c=el('div',undefined,'thumb-slot');c.dataset.thumb=src;const existing=thumbCache.get(src);if(existing){const im=el('img');im.alt='';im.draggable=false;im.src=existing;c.append(im);}else{c.textContent='بتتجهّز المعاينة…';}return c;}
function visibleThumbs(r){
 ++thumbEpoch;if(thumbFile!==r?.file){dropThumbs();thumbFile=r?.file;return visibleThumbs(r);}
 const failThumb=slot=>{slot.textContent='المعاينة غير متاحة';};if(!r||!globalThis.PDFRender){for(const slot of ui.list.querySelectorAll('.thumb-slot'))failThumb(slot);return;}
 const slots=[...ui.list.querySelectorAll('.thumb-slot:not(:has(img))')];if(!slots.length)return;const file=r.file,realEpoch=thumbEpoch;
 thumbPending=thumbPending.catch(()=>{}).then(async()=>{if(thumbEpoch!==realEpoch||thumbFile!==file||current!=='organize'||!st().visual)return;
  try{if(!thumbDoc){const q=await renderTask(r,globalThis.PDFRender);if(thumbFile!==file){await q.destroy();return;}thumbTask=q;thumbDoc=await q.promise;}
   for(const slot of slots){if(thumbEpoch!==realEpoch||thumbFile!==file||!slot.isConnected)return;const src=Number(slot.dataset.thumb);let data=thumbCache.get(src),p,c;
    if(!data){try{p=await thumbDoc.getPage(src+1);const v1=p.getViewport({scale:1});const scale=Math.min(235/v1.width,270/v1.height,1.25);if(!Number.isFinite(scale)||scale<=0)throw Error('geometry');const v=p.getViewport({scale});c=scanCanvas(Math.max(1,Math.ceil(v.width)),Math.max(1,Math.ceil(v.height)));await p.render({canvas:c,canvasContext:c.getContext('2d',{alpha:false}),viewport:v,annotationMode:globalThis.PDFRender.AnnotationMode.DISABLE,background:'#fff'}).promise;data=c.toDataURL('image/jpeg',.77);
      if(thumbFile!==file)return;thumbCache.set(src,data);if(thumbCache.size>64)thumbCache.delete(thumbCache.keys().next().value);
     }catch{if(thumbEpoch===realEpoch)failThumb(slot);continue;}finally{if(c)c.width=c.height=1;if(p)p.cleanup();}}
    if(thumbEpoch!==realEpoch||!slot.isConnected)return;const im=el('img');im.alt='';im.draggable=false;im.src=data;slot.replaceChildren(im);
   }
  }catch{if(thumbEpoch===realEpoch)for(const slot of slots)if(slot.isConnected)failThumb(slot);}
 });
}
function render(focus){
 const t=tools[current],s=st();$('tool-name').textContent=t.name;$('tool-help').textContent=t.hint;$('out-help').textContent=t.help;
 for(const b of ui.tools.children)b.setAttribute('aria-pressed',String(b.dataset.tool===current));
 $('formats').textContent=['ocr','scan'].includes(current)?'PDF / JPG / PNG / WebP':['images','imageword'].includes(current)?'JPG / PNG / WebP':'PDF';const photos='.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',pdfs='.pdf,application/pdf';ui.input.accept=['ocr','scan'].includes(current)?pdfs+','+photos:['images','imageword'].includes(current)?photos:pdfs;ui.input.multiple=canMany();
 $('bulk').hidden=!isPages()||!s.files.length; $('rotate-all').hidden=current!=='rotate';
 const rows=isPages()?s.rows:s.files;const visual=current==='organize'&&s.visual&&!!s.files.length;const groups=Math.max(1,Math.ceil(rows.length/THUMB_BATCH));
 if(visual&&focus){const i=rows.findIndex(x=>x.key===focus.key);if(i>=0)s.thumbGroup=Math.floor(i/THUMB_BATCH);}
 s.thumbGroup=Math.min(groups-1,Math.max(0,s.thumbGroup));const offset=visual?s.thumbGroup*THUMB_BATCH:0;
 $('preview-actions').hidden=current!=='organize'||!s.files.length;$('thumb-toggle').textContent=visual?'عرض قائمة الأرقام':'عرض الصور المصغّرة';$('thumb-toggle').setAttribute('aria-pressed',String(visual));$('thumb-toggle').disabled=busy;$('thumb-pager').hidden=!visual||groups<=1;
 $('thumb-set').textContent=fmt(s.thumbGroup+1)+' من '+fmt(groups);$('thumb-prev').disabled=busy||s.thumbGroup<=0;$('thumb-next').disabled=busy||s.thumbGroup>=groups-1;
 $('thumb-hint').hidden=!visual;ui.list.classList.toggle('visual-pages',visual);ui.list.parentElement.classList.toggle('visual-listbox',visual);
 if(!visual&&thumbFile)dropThumbs();
 $('count').textContent=fmt(rows.length)+(isPages()?' صفحة':' ملف');$('empty').hidden=rows.length>0;
 $('empty').textContent=isPages()&&s.files.length?'مفيش صفحات في القائمة. اضغط «رجّع الترتيب والاتجاه».':'اختار ملف عشان تبدأ.';
 ui.list.replaceChildren();
 (visual?rows.slice(offset,offset+THUMB_BATCH):rows).forEach((r,j)=>{const i=j+offset;const li=el('li',undefined,'entry');li.dataset.key=r.key;li.draggable=!busy&&((current==='merge'||current==='images'||current==='organize'||current==='mix'||current==='compare')&&rows.length>1);
 const p=el('span',fmt(i+1),'idx');p.setAttribute('aria-label','ترتيب '+fmt(i+1));const label=r.file?r.file.name:('الصفحة الأصلية '+fmt(r.src+1));
 const name=el('bdi',label,'name');name.title=label;
 const v=r.file?(r.doc?(current==='compare'?((i===0?'A':'B')+' · '):'')+fmt(r.pages)+' صفحة':r.w+' × '+r.h+' px'):(r.w+' × '+r.h+' pt · '+r.angle+'°');const meta=el('div',undefined,'meta');meta.append(name,el('bdi',v,'dim'));
 const actions=el('div',undefined,'controls');const specs=[];
 if(current==='merge'||current==='images'||current==='organize'||current==='mix'||current==='compare')specs.push(['up','↑ قدّم',i===0],['down','↓ أخّر',i===rows.length-1]);
 if(current==='rotate')specs.push(['left','↶ لفّ',false],['right','↻ لفّ',false]);
 if(visual)specs.push(['place','انقل لموضع…',rows.length<2]);
 if(r.file&&!r.doc)specs.push(['preview','👁 معاينة',false]);
 if(!isPages()||current==='organize')specs.push(['remove','احذف',false]);
 for(const [id,l,disabled] of specs){const b=el('button',l,id);b.type='button';b.dataset.action=id;b.disabled=busy||disabled;b.setAttribute('aria-label',l+' '+label);actions.append(b);}
 li.append(p,meta,actions);if(r.file&&!r.doc){li.classList.add('has-photo');const tb=el('button',undefined,'thumbbtn');tb.type='button';tb.dataset.action='preview';tb.setAttribute('aria-label','معاينة '+label);const im=el('img');im.alt='';im.src=photoURL(r);im.draggable=false;tb.append(im);li.append(tb);}if(visual)li.append(thumbCard(r.src));ui.list.append(li);
 }); dropPhotoURLs(); if(visual&&!busy)visibleThumbs(s.files[0]);syncMessages();statusBtn();
 if(focus){const row=ui.list.querySelector('[data-key="'+focus.key+'"]');(row?.querySelector('button.'+focus.action+':not(:disabled)')||row?.querySelector('button:not(:disabled)')||$('pick')).focus();}
}
for(const [key,t] of Object.entries(tools)){const b=el('button',undefined,'tool');b.type='button';b.dataset.tool=key;const label=el('span',t.name);if(Number(t.badge)>22)label.append(el('small','جديد','new-badge'));b.append(el('span',t.badge,'badge'),label);ui.tools.append(b);}
ui.tools.addEventListener('click',e=>{const b=e.target.closest('button[data-tool]');if(!b||busy)return;current=b.dataset.tool;$('filename').value=st().name;settings();render();});
const searchAlias={pdfword:'تحويل وورد قابل للتعديل word docx extract pdf layout',imageword:'تحويل صورة وورد قابل للتعديل word docx image arabic OCR',compare:'مقارنة اختلاف فرق ملفات compare diff difference',searchable:'pdf ocr searchable بحث قابل للبحث',scan:'سكانر scan scanner deskew تعديل ميل تنظيف خلفية',ocr:'مسح ضوئي سكانر scanner scan arabic english',text:'نص text copy txt',note:'تعليقات comment annotation',paper:'تحجيم resize letter a4',booklet:'طباعة مطوية print brochure duplex',batches:'تقسيم split batch chunks',mix:'فردي زوجي interleave odd even',watermark:'ختم stamp watermark',compress:'ضغط compress reduce',render:'image تحويل صورة jpg png export',images:'جاليري jpeg png webp image',meta:'metadata properties',merge:'ضم combine merge',organize:'إعادة ترتيب معاينة صور مصغرة ترتيب reorder delete thumbs thumbnails',rotate:'دوران rotation',number:'ترقيم pagination',crop:'تقليم margins crop',blanks:'إدراج insert blank',nup:'طباعة صفحات متعددة handout print'};
$('tool-search').addEventListener('input',()=>{const q=$('tool-search').value.trim().toLowerCase();let count=0;for(const b of ui.tools.children){const t=tools[b.dataset.tool];b.hidden=!!q&&!q.split(/\s+/).every(w=>(t.name+' '+(searchAlias[b.dataset.tool]||'')).toLowerCase().includes(w));if(!b.hidden)count++;}$('tool-results').textContent=q?(count?'نتائج الأدوات: '+fmt(count):'مفيش أداة بالاسم ده. جرّب كلمة أقصر.'):'';});
$('clear-job').addEventListener('click',()=>{if(busy)return;if(!window.confirm('تمسح كل الملفات من الأدوات؟ الملفات الأصلية على جهازك مش هتتغير.'))return;dropThumbs();for(const x of Object.values(states)){x.files=[];x.rows=[];x.range='';x.inMsg='';x.outMsg='';x.inWarn=x.outWarn=false;}settings();render();inputMessage('اتمسحت الملفات من الصفحة. الملفات على جهازك زي ما هي.');});
$('filename').addEventListener('input',()=>{st().name=$('filename').value;outMessage('');});
function makeRows(doc){return doc.getPages().map((p,src)=>({key:++serial,src,w:Math.round(p.getWidth()),h:Math.round(p.getHeight()),angle:((p.getRotation().angle%360)+360)%360}));}
function fail(msg){return new Error(msg);}
async function loadPdf(file){
 if(!/\.pdf$/i.test(file.name))throw fail('اختار PDF.');const source=new Uint8Array(await file.arrayBuffer());
 if(!new TextDecoder().decode(source.subarray(0,1024)).includes('%PDF-'))throw fail('مش PDF صالح.');
 let doc;try{doc=await PDFDocument.load(source,{updateMetadata:false,throwOnInvalidObject:true});}catch(e){if(e?.constructor?.name==='EncryptedPDFError'||/encrypted/i.test(e.message||''))throw fail('الملف محمي وغير مدعوم.');throw fail('ماقدرتش أقرا الـPDF.');}
 if(doc.isEncrypted)throw fail('الملف محمي وغير مدعوم.');
 const N=PDFName.of; const protectedEdit=doc.context.enumerateIndirectObjects().some(([,o])=>o instanceof PDFDict&&(['Type','FT','V'].some(k=>String(o.get(N(k)))==='/Sig')||o.has(N('ByteRange'))));
 if(protectedEdit||doc.catalog.has(N('AcroForm'))||doc.catalog.has(N('Perms')))throw fail('الملفات الموقّعة أو النماذج التفاعلية مش مدعومة.');
 const n=doc.getPageCount();if(n<1||n>MAX_PAGES)throw fail('لازم يكون فيه من صفحة لحد ٢٥٠ صفحة.');return {key:++serial,file,doc,pages:n};
}
function loadImg(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(fail('ماقدرتش أقرا الصورة.'));img.src=url;});}
async function loadPhoto(file){
 if(!/\.(jpg|jpeg|png|webp)$/i.test(file.name))throw fail('الصور المتاحة JPG أو PNG أو WebP.');const head=new Uint8Array(await file.slice(0,12).arrayBuffer());const part=(s,e)=>String.fromCharCode(...head.slice(s,e));
 if(!((head[0]===255&&head[1]===216&&head[2]===255)||(head[0]===137&&part(1,4)==='PNG')||(part(0,4)==='RIFF'&&part(8,12)==='WEBP')))throw fail('الملف مش صورة من الصيغ المتاحة.');
 const u=URL.createObjectURL(file);try{const img=await loadImg(u),w=img.naturalWidth,h=img.naturalHeight;if(!w||!h||w*h>DRAW_LIMIT)throw fail('أبعاد الصورة أكبر من الحد المتاح.');return {key:++serial,file,w,h};}finally{URL.revokeObjectURL(u);}
}
async function add(files){if(!lib||busy||!files.length)return;const s=st();busy=true;render(); inputMessage('بقرأ الملفات…');outMessage('');let adds=0,skip=0;const problems=new Set();
 try{if(!canMany()&&files.length>1){inputMessage('الأداة دي بتقبل ملف واحد في كل مرة.',true);return;}
 for(const f of files){try{const filesInUse=Object.values(states).flatMap(x=>x.files);const capBytes=(['images','imageword'].includes(current)?IMAGE_BYTES:MAX_BYTES);if(!f.size||f.size>capBytes||f.size+filesInUse.reduce((a,x)=>a+x.file.size,0)>capBytes+(canMany()?0:s.files.reduce((a,x)=>a+x.file.size,0)))throw fail('حجم الملفات في البرنامج فوق '+fmt(capBytes/MiB)+' ميجابايت أو الملف فارغ.');
 if(current==='mix'&&s.files.length>=2)throw fail('أداة التبادل بتقبل ملفين بس.');if(current==='compare'&&s.files.length>=2)throw fail('المقارنة بتقبل ملفين بس.');if(canMany()&&s.files.length>=MAX_FILES)throw fail('وصلت لحد '+fmt(MAX_FILES)+' ملف.'); if((['images','imageword'].includes(current)||['ocr','scan'].includes(current)&&!/\.pdf$/i.test(f.name))&&f.size>25*MiB)throw fail('الصورة أكبر من ٢٥ ميجابايت.');
 const r=(['images','imageword'].includes(current)||['ocr','scan'].includes(current)&&!/\.pdf$/i.test(f.name))?await loadPhoto(f):await loadPdf(f);
 if(['merge','mix'].includes(current)&&r.pages+s.files.reduce((n,x)=>n+x.pages,0)>MAX_PAGES)throw fail('المجموع أعلى من ٢٥٠ صفحة.');
 if(canMany())s.files.push(r);else{if(current==='organize'){dropThumbs();s.thumbGroup=0;}s.files=[r];s.rows=isPages()?makeRows(r.doc):[];s.range='';settings();}adds++;
 }catch(e){skip++;problems.add(String(e.message||'ملف غير مدعوم.').slice(0,175));}}
 inputMessage((adds?'اتضاف '+fmt(adds)+' ملف. ':'')+(skip?'اتخطّينا '+fmt(skip)+' ملف: '+[...problems].join(' '):''),!!skip);
 }finally{busy=false;render();}}
$('pick').addEventListener('click',()=>ui.input.click());ui.input.addEventListener('change',()=>{const f=Array.from(ui.input.files||[]);ui.input.value='';add(f);});
for(const type of ['dragover','drop'])window.addEventListener(type,e=>e.preventDefault());$('zone').addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files')&&!busy)$('zone').classList.add('over');});$('zone').addEventListener('dragleave',()=>$('zone').classList.remove('over'));$('zone').addEventListener('drop',e=>{$('zone').classList.remove('over');add(Array.from(e.dataTransfer.files||[]));});
function entries(){return isPages()?st().rows:st().files;}
function move(from,to){const r=entries();if(from<0||to<0||to>=r.length||from===to)return false;r.splice(to,0,r.splice(from,1)[0]);return true;}
ui.list.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||busy)return;const r=entries(),key=Number(b.closest('li').dataset.key),i=r.findIndex(x=>x.key===key);if(i<0)return;const a=b.dataset.action;
 if(a==='preview'){openLightbox(key);return;}
 if(a==='up'||a==='down'){if(!move(i,i+(a==='up'?-1:1)))return;inputMessage('الترتيب اتعدّل.');}
 else if(a==='place'){const ask=window.prompt('انقل الصفحة لموضع كام؟ من ١ لحد '+fmt(r.length),String(i+1));if(ask===null)return;const n=num(ask);if(!Number.isInteger(n)||n<1||n>r.length){inputMessage('اكتب موضع من ١ لحد '+fmt(r.length)+'.',true);return;}if(!move(i,n-1))return;inputMessage('اتنقلت الصفحة للموضع '+fmt(n)+'.');}
 else if(a==='remove'){r.splice(i,1);inputMessage('اتشال من القائمة.');if(!st().files.length){st().range='';settings();}}
 else{r[i].angle=(r[i].angle+(a==='left'?270:90))%360;inputMessage('زاوية الصفحة دلوقتي '+fmt(r[i].angle)+' درجة.');}
 outMessage('');render({key:a==='remove'?(r[Math.min(i,r.length-1)]?.key||0):key,action:a});});
ui.list.addEventListener('dragstart',e=>{const row=e.target.closest('li');if(!row||!row.draggable)return;dragged=Number(row.dataset.key);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(dragged));});
ui.list.addEventListener('dragover',e=>{if(dragged===null)return;const row=e.target.closest('li');if(row){e.preventDefault();for(const li of ui.list.children)li.classList.toggle('dragover',li===row);}});
function clearDrag(){dragged=null;ui.list.querySelectorAll('.dragover').forEach(r=>r.classList.remove('dragover'));}ui.list.addEventListener('dragend',clearDrag);
ui.list.addEventListener('drop',e=>{const row=e.target.closest('li');if(!row||dragged===null||busy)return;e.preventDefault();const items=entries();if(move(items.findIndex(x=>x.key===dragged),items.findIndex(x=>x.key===Number(row.dataset.key)))){inputMessage('الترتيب اتعدّل.');outMessage('');render();}clearDrag();});
$('thumb-toggle').addEventListener('click',()=>{if(busy||current!=='organize'||!st().files.length)return;st().visual=!st().visual;render();});
for(const [id,step] of [['thumb-prev',-1],['thumb-next',1]])$(id).addEventListener('click',()=>{if(busy||current!=='organize'||!st().visual)return;st().thumbGroup+=step;render();});
$('rotate-all').addEventListener('click',()=>{st().rows.forEach(r=>r.angle=(r.angle+90)%360);inputMessage('اتلفّت كل الصفحات ٩٠ درجة.');outMessage('');render();});
$('reset-order').addEventListener('click',()=>{if(!st().files[0])return;st().rows=makeRows(st().files[0].doc);inputMessage('رجع ترتيب واتجاه الصفحات للأصل.');outMessage('');render();});
const SAVE={useObjectStreams:true,addDefaultPage:false,updateFieldAppearances:false};
function cleanName(s){let b=s.trim().replace(/\.(pdf|zip|jpg|png|txt|html|docx)$/i,'').replace(/[<>:"/\\|?*\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'-').replace(/^[. ]+|[. ]+$/g,'').slice(0,72).replace(/[. ]+$/g,'');if(/^(CON|PRN|AUX|NUL|COM[0-9¹²³]|LPT[0-9¹²³])(?:\.|$)/i.test(b))b='PDF-'+b;return b||tools[current].file;}
function genericRange(str,n){const digits='٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹';const cleaned=str.trim().replace(/[٠-٩۰-۹]/g,c=>String(digits.indexOf(c)%10)).replace(/[،؛;]/g,',').replace(/[–−]/g,'-');if(!cleaned)throw fail('اكتب الصفحات المطلوبة، مثال: 1-3, 5.');const seen=new Set();const groups=[];
 for(const part of cleaned.split(',')){const m=part.trim().match(/^(\d{1,4})(?:\s*-\s*(\d{1,4}))?$/);if(!m)throw fail('اكتب رقم صفحة أو نطاق صحيح، مثال: 1-3, 5.');const a=+m[1], b=m[2]?+m[2]:a;if(a<1||b<a||b>n)throw fail('الأرقام لازم تكون من ١ لحد '+fmt(n)+' وبداية النطاق قبل نهايته.');const rr=[];for(let i=a;i<=b;i++){if(seen.has(i))throw fail('فيه رقم صفحة مكرر في النطاقات.');seen.add(i);rr.push(i-1);}groups.push(rr);}
 return groups;}
async function fresh(){return await PDFDocument.create({updateMetadata:false});}
async function copy(src,idx){const d=await fresh();for(const p of await d.copyPages(src,idx))d.addPage(p);return d;}
const encoder=new TextEncoder();
const crcTable=Uint32Array.from({length:256},(_,i)=>{for(let n=0;n<8;n++)i=i&1?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
function crc32(u){let n=0xffffffff;for(const b of u)n=crcTable[(n^b)&255]^(n>>>8);return (n^0xffffffff)>>>0;}
function zip(files){const lh=[],ch=[];let at=0,size=0;for(const f of files){const n=encoder.encode(f.name),u=f.bytes,crc=crc32(u);const l=new Uint8Array(30+n.length),ld=new DataView(l.buffer);const c=new Uint8Array(46+n.length),cd=new DataView(c.buffer);
 const w=(ar,p,v)=>ar.setUint16(p,v,true),v=(ar,p,x)=>ar.setUint32(p,x,true);
 v(ld,0,0x04034b50);w(ld,4,20);w(ld,6,0x800);w(ld,12,33);v(ld,14,crc);v(ld,18,u.length);v(ld,22,u.length);w(ld,26,n.length);l.set(n,30);
 v(cd,0,0x02014b50);w(cd,4,20);w(cd,6,20);w(cd,8,0x800);w(cd,14,33);v(cd,16,crc);v(cd,20,u.length);v(cd,24,u.length);w(cd,28,n.length);v(cd,42,at);c.set(n,46);
 lh.push(l,u);ch.push(c);at+=l.length+u.length;size+=c.length;}
 const e=new Uint8Array(22),d=new DataView(e.buffer); d.setUint32(0,0x06054b50,true);d.setUint16(8,files.length,true);d.setUint16(10,files.length,true);d.setUint32(12,size,true);d.setUint32(16,at,true);
 return new Blob([...lh,...ch,e],{type:'application/zip'});}
function canvas(img,max){const ow=img.naturalWidth,oh=img.naturalHeight,k=Math.min(1,max/Math.max(ow,oh)),c=el('canvas');c.width=Math.max(1,Math.round(ow*k));c.height=Math.max(1,Math.round(oh*k));const ctx=c.getContext('2d',{alpha:false});ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,c.width,c.height);return c;}
function jpeg(c,q){return new Promise((resolve,reject)=>c.toBlob(f=>f&&f.type==='image/jpeg'?resolve(f):reject(fail('ماقدرتش أجهّز الصورة.')),'image/jpeg',q));}
async function convert(s){const d=await fresh();let i=0;const a=210*72/25.4,b=297*72/25.4;
 for(const r of s.files){const url=URL.createObjectURL(r.file);let c;try{outMessage('بجهّز الصورة '+fmt(++i)+' من '+fmt(s.files.length)+'…');const im=await loadImg(url);c=canvas(im,s.imageQuality==='small'?1400:2400);const pict=await d.embedJpg(new Uint8Array(await (await jpeg(c,s.imageQuality==='small'?.78:.94)).arrayBuffer()));const land=s.orientation==='landscape'||(s.orientation==='auto'&&r.w>r.h),pw=land?b:a,ph=land?a:b,p=d.addPage([pw,ph]);const k=Math.min((pw-45.354)/pict.width,(ph-45.354)/pict.height),w=k*pict.width,h=k*pict.height;p.drawImage(pict,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h});}finally{URL.revokeObjectURL(url);if(c)c.width=c.height=1;}}
 return await d.save(SAVE);}
async function shrink(r,method){const d=await PDFDocument.load(await r.file.arrayBuffer(),{updateMetadata:false,throwOnInvalidObject:true});if(d.isEncrypted)throw fail('الملف محمي وغير مدعوم.'); let changed=0;const N=PDFName.of;
 if(method==='jpeg'){
  const candidates=d.context.enumerateIndirectObjects().filter(([,x])=>x instanceof PDFRawStream&&String(x.dict.get(N('Subtype')))==='/Image'&&String(x.dict.get(N('Filter')))==='/DCTDecode'&&String(x.dict.get(N('ColorSpace')))==='/DeviceRGB'&&String(x.dict.get(N('BitsPerComponent')))==='8'&&!['Decode','DecodeParms','Mask','SMask','SMaskInData','ImageMask','Alternates','Matte'].some(k=>x.dict.has(N(k))));
  for(const [ref,x] of candidates){const w=Number(String(x.dict.get(N('Width')))),h=Number(String(x.dict.get(N('Height'))));if(!w||!h||w*h>DRAW_LIMIT||x.contents.length<2048)continue;const u=URL.createObjectURL(new Blob([x.contents],{type:'image/jpeg'}));let c;
   try{const im=await loadImg(u);if(im.naturalWidth!==w||im.naturalHeight!==h)continue;c=canvas(im,Math.max(w,h));const b=new Uint8Array(await (await jpeg(c,.72)).arrayBuffer());if(b.length+128<x.contents.length){const nd=x.dict.clone();d.context.assign(ref,PDFRawStream.of(nd,b));changed++;}}
   catch(err){/* Skip JPEG streams this browser did not decode. */}finally{URL.revokeObjectURL(u);if(c)c.width=c.height=1;}
  }
 }
 return {data:await d.save(SAVE),changed};
}
function pageIndices(s,r,sorted=false){const list=s.range.trim()?genericRange(s.range,r.pages).flat():r.doc.getPageIndices();return sorted?list.sort((a,b)=>a-b):list;}
function num(s,decimal=false){const digits='٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹';const str=s.trim().replace(/[٠-٩۰-۹]/g,c=>String(digits.indexOf(c)%10)).replace(/[٫,]/g,'.');const valid=decimal?/^\d{1,4}(?:\.\d{1,2})?$/:/^\d{1,5}$/;return valid.test(str)?Number(str):NaN;}
function shownPage(p){
 const m=p.getMediaBox(), c=p.getCropBox(), x=Math.max(m.x,c.x),y=Math.max(m.y,c.y),w=Math.min(m.x+m.width,c.x+c.width)-x,h=Math.min(m.y+m.height,c.y+c.height)-y;
 const raw=p.getRotation().angle,r=((raw%360)+360)%360;
 if(![0,90,180,270].includes(r)||![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)throw fail('في صفحة مقاسها أو اتجاهها مش مدعوم.');
 const u=p.node.get(PDFName.of('UserUnit'));const unit=u?p.doc.context.lookup(u).asNumber():1;
 if(!Number.isFinite(unit)||unit<=0)throw fail('وحدة مقاس الصفحة غير مدعومة.');
 const right=[1,0,-1,0][r/90],up=[0,1,0,-1][r/90],ox=x+((r===90||r===180)?w:0),oy=y+((r===180||r===270)?h:0);
 return {w:r%180?h:w,h:r%180?w:h,r,unit,box:{left:x,bottom:y,right:x+w,top:y+h},at:(a,b)=>({x:ox+right*a-up*b,y:oy+up*a+right*b})};}
async function original(r){return await PDFDocument.load(await r.file.arrayBuffer(),{updateMetadata:false,throwOnInvalidObject:true});}
function labelCanvas(value){const c=el('canvas');let ctx=c.getContext('2d');const font='700 70px Tahoma, Arial, sans-serif';ctx.font=font;
 const metric=ctx.measureText(value),size=Math.ceil(Math.max(metric.width,metric.actualBoundingBoxLeft+metric.actualBoundingBoxRight));c.width=Math.min(6500,size+36);c.height=110;ctx=c.getContext('2d');ctx.font=font;ctx.textBaseline='middle';ctx.textAlign='center';ctx.direction=/^[^a-zA-Z\u0600-\u06ff]*[\u0600-\u06ff]/u.test(value)?'rtl':'ltr';ctx.fillStyle='#24483f';ctx.fillText(value,c.width/2,c.height/2,c.width-14);return c;}
function canvasBlob(c,type,q){return new Promise((resolve,reject)=>c.toBlob(data=>data&&data.type===type?resolve(data):reject(fail('ماقدرتش أجهز الصورة.')),type,q));}
async function stamp(s,mode){const a=s.files[0],ids=pageIndices(s,a,true),d=await original(a),isMark=mode==='watermark';const start=num(s.first);
 const mark=s.mark.trim().replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'');if(isMark&&!mark)throw fail('اكتب نص العلامة المائية.');
 if(!isMark&&(!Number.isInteger(start)||start<1||start+ids.length-1>99999))throw fail('اكتب رقم بداية من ١ لحد ٩٩٩٩٩، بشرط إن آخر رقم مايزيدش عن الحد.');
 let shared=null;
 for(const [i,id] of ids.entries()){
  const p=d.getPage(id),g=shownPage(p),limit=Math.min(g.w,g.h),angle=isMark&&s.markPosition==='diagonal'?35:0;
  if(!shared){const c=labelCanvas(isMark?mark:(s.numerals==='arabic'?new Intl.NumberFormat('ar-EG',{useGrouping:false}).format(start+i):String(start+i)));const raw=await canvasBlob(c,'image/png');shared=await d.embedPng(await raw.arrayBuffer());c.width=c.height=1;}
  const theta=angle*Math.PI/180,co=Math.cos(theta),si=Math.sin(theta),aspect=shared.width/shared.height;
  let h=Math.min(isMark?limit*.095:Math.min(limit*.043,21/g.unit),limit*.80/aspect),w=h*aspect;
  if(angle){const factor=Math.min(1,g.w*.83/(w*co+h*si),g.h*.80/(w*si+h*co));h*=factor;w*=factor;}
  const margin=Math.min(22/g.unit,limit*.12);let cx=g.w/2,cy=g.h/2;
  if(isMark&&s.markPosition==='header')cy=g.h-margin-h/2;
  if(!isMark){const pos=s.numberPosition;cy=pos.startsWith('top')?g.h-margin-h/2:margin+h/2;if(pos.endsWith('right'))cx=g.w-margin-w/2;if(pos.endsWith('left'))cx=margin+w/2;}
  p.drawImage(shared,{...g.at(cx-(w*co-h*si)/2,cy-(w*si+h*co)/2),width:w,height:h,rotate:degrees((g.r+angle)%360),opacity:isMark?({soft:.22,medium:.39,strong:.69}[s.tone]||.22):.96});
  if(!isMark)shared=null;
 }
 return await d.save(SAVE);}
async function crop(s){const a=s.files[0],ids=pageIndices(s,a),values=['top','right','bottom','left'].map(k=>num(s[k],true));
 if(values.some(n=>!Number.isFinite(n)||n>600)||!values.some(n=>n>0))throw fail('اكتب أرقام من ٠ لحد ٦٠٠ مم، وهامش واحد على الأقل أكبر من صفر.');
 const d=await original(a);
 for(const id of ids){const p=d.getPage(id),g=shownPage(p),[top,right,bottom,left]=values.map(n=>n*72/25.4/g.unit);
  if(g.w-left-right<12/g.unit||g.h-top-bottom<12/g.unit)throw fail('الهوامش دي هتسيب مساحة صغيرة جدًا في الصفحة '+fmt(id+1)+'. قلّل القص.');
  const a=g.at(left,bottom),b=g.at(g.w-right,g.h-top);p.setCropBox(Math.min(a.x,b.x),Math.min(a.y,b.y),Math.abs(a.x-b.x),Math.abs(a.y-b.y));
 }
 return await d.save(SAVE);}
class LocalRenderData {async fetch({filename}){const table=globalThis.toolboxRenderData;if(!table||!Object.hasOwn(table,filename))throw new Error('PDF render asset unavailable');return Uint8Array.fromBase64(table[filename]);}}
async function renderTask(a,api){return api.getDocument({data:new Uint8Array(await a.file.arrayBuffer()),useWorkerFetch:false,BinaryDataFactory:LocalRenderData,disableFontFace:true,useSystemFonts:false,disableWorkerRendering:true,isOffscreenCanvasSupported:false,isImageDecoderSupported:false,stopAtErrors:true,isEvalSupported:false,enableXfa:false,useWasm:true,standardFontDataUrl:'embedded/',cMapUrl:'embedded/',verbosity:0});}
async function renderImages(s){
 const a=s.files[0],ids=pageIndices(s,a),api=globalThis.PDFRender;
 if(!api||!globalThis.pdfjsWorker||!globalThis.toolboxRenderData||!Uint8Array.fromBase64)throw fail('استخراج الصور محتاج Chrome حديث وكل ملفات الـZIP بعد فك الضغط.');
 if(ids.length>40)throw fail('اختار ٤٠ صفحة أو أقل في المرة.');
 const task=await renderTask(a,api);
 const files=[];let total=0;const detail=Number(s.detail),type=s.format==='jpg'?'image/jpeg':'image/png';
 try{const doc=await task.promise;for(const id of ids){const p=await doc.getPage(id+1),v=p.getViewport({scale:detail/72});outMessage('بجهّز صورة '+fmt(files.length+1)+' من '+fmt(ids.length)+'…');
  if(!Number.isFinite(v.width*v.height)||v.width<1||v.height<1||v.width>10000||v.height>10000||v.width*v.height>18e6)throw fail('الصفحة '+fmt(id+1)+' كبيرة على الدقة دي. اختار دقة أقل.');
  const can=el('canvas');can.width=Math.ceil(v.width);can.height=Math.ceil(v.height);
  try{await p.render({canvas:can,canvasContext:can.getContext('2d',{alpha:false}),viewport:v,annotationMode:api.AnnotationMode.DISABLE,background:'#fff'}).promise;
   const data=await canvasBlob(can,type,.9);total+=data.size;if(total>90*MiB)throw fail('حجم الصور عدى ٩٠ ميجابايت. اختار صفحات أقل أو استخدم JPG.');
   files.push({name:`${String(files.length+1).padStart(2,'0')}-Page-${String(id+1).padStart(3,'0')}.${s.format}`,bytes:new Uint8Array(await data.arrayBuffer())});
  }finally{can.width=can.height=1;p.cleanup();}
 }}finally{await task.destroy();}
 return files;}
async function alternate(s){const d=await fresh(),[a,b]=s.files,pa=await d.copyPages(a.doc,a.doc.getPageIndices()),pb=await d.copyPages(b.doc,b.doc.getPageIndices());
 for(let i=0;i<Math.max(pa.length,pb.length);i++){if(pa[i])d.addPage(pa[i]);if(pb[i])d.addPage(pb[i]);}return {data:await d.save(SAVE),n:d.getPageCount()};}
async function addBlanks(s){const a=s.files[0],d=await original(a),n=num(s.blankCount),before=s.insertWhere==='before';if(!Number.isInteger(n)||n<1||n>5)throw fail('اختار من صفحة واحدة لحد ٥ صفحات لكل موضع.');
 const ids=before?[0]:pageIndices(s,a,true);if(!before&&!s.range.trim())throw fail('حدد الصفحات اللي عايز تضيف الورق الفاضي بعدها.');
 if(a.pages+n*ids.length>MAX_PAGES)throw fail('الناتج هيعدّي ٢٥٠ صفحة. اختر صفحات أقل.');
 const refs=ids.map(id=>shownPage(d.getPage(id)));let offset=0;
 for(const [i,id] of ids.entries()){const g=refs[i],w=g.w*g.unit,h=g.h*g.unit;if(w>14400||h>14400)throw fail('مقاس الورقة كبير جدًا.');for(let j=0;j<n;j++)d.insertPage((before?0:id+1)+offset++,[w,h]);}
 return {data:await d.save(SAVE),n:d.getPageCount()};}
async function layoutPages(s,multi){
 const a=s.files[0],d=await fresh(),ids=pageIndices(s,a),paddingMM=num(s.margin,true);
 if(!Number.isFinite(paddingMM)||paddingMM>45)throw fail('الهامش لازم يكون من ٠ إلى ٤٥ مم.');
 let [pw,ph]=({a4:[210*72/25.4,297*72/25.4],a5:[148*72/25.4,210*72/25.4],letter:[612,792]})[s.paperSize];if(s.paperDirection==='landscape')[pw,ph]=[ph,pw];
 const n=multi?Number(s.sheetCount):1, cols=multi?2:1,rows=n/cols,pad=paddingMM*72/25.4,gap=multi?7:0, cw=(pw-2*pad-(cols-1)*gap)/cols,ch=(ph-2*pad-(rows-1)*gap)/rows;
 if(cw<28||ch<28)throw fail('الهامش كبير على مقاس الورق ده.');let sheet;
 for(const [i,id] of ids.entries()){
  if(i%n===0)sheet=d.addPage([pw,ph]);
  const p=a.doc.getPage(id),g=shownPage(p),col=(i%n)%cols,row=Math.floor((i%n)/cols),cx=pad+(multi&&s.sheetFlow==='rtl'?cols-1-col:col)*(cw+gap),cy=ph-pad-ch-row*(ch+gap);
  const cont=p.node.Contents();if(!cont||(typeof cont.size==='function'&&cont.size()===0))continue;
  const form=await d.embedPage(p,g.box),scale=Math.min(cw/g.w,ch/g.h),w=g.w*scale,h=g.h*scale,x=cx+(cw-w)/2,y=cy+(ch-h)/2;
  sheet.drawPage(form,{x:x+(g.r===180||g.r===270?w:0),y:y+(g.r===90||g.r===180?h:0),width:form.width*scale,height:form.height*scale,rotate:degrees((360-g.r)%360)});
 }
 return {data:await d.save(SAVE),n:d.getPageCount()};}
async function textFrom(s){const a=s.files[0],ids=pageIndices(s,a),api=globalThis.PDFRender;
 if(!api||!globalThis.pdfjsWorker||!globalThis.toolboxRenderData||!Uint8Array.fromBase64)throw fail('استخراج النص محتاج Chrome حديث وكل ملفات المجلد.');
 const task=await renderTask(a,api),out=[];let found=0,ch=0;
 try{const doc=await task.promise;for(const id of ids){const p=await doc.getPage(id+1);const data=await p.getTextContent();
  const text=data.items.filter(x=>typeof x.str==='string').map(x=>x.str+(x.hasEOL?'\n':' ')).join('').replace(/ +\n/g,'\n').trim();
  if(text)found++;ch+=text.length;if(ch>10e6)throw fail('النص كبير جدًا. اختار صفحات أقل.');out.push('['+'صفحة '+fmt(id+1)+']\n'+(text||'[مفيش نص قابل للاستخراج]'));p.cleanup();}}
 finally{await task.destroy();}
 if(!found)throw fail('مفيش نص قابل للاستخراج في الصفحات دي. لو دي صور ممسوحة، فهي محتاجة OCR.');
 return {data:new Blob(['\uFEFF'+out.join('\r\n\r\n').replace(/(?<!\r)\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}),found,n:ids.length};}
async function docInfo(s){const vals=[s.docTitle,s.docAuthor,s.docSubject].map(x=>x.trim());if(!vals.some(Boolean))throw fail('اكتب قيمة واحدة على الأقل لتعديل بيانات المستند.');
 const a=s.files[0],d=await original(a),set=[v=>d.setTitle(v),v=>d.setAuthor(v),v=>d.setSubject(v)];vals.forEach((v,i)=>{if(v)set[i](v);});return {data:await d.save(SAVE),n:a.pages};}
async function drawFitted(d,sheet,p,cx,cy,cw,ch){const pGeom=shownPage(p),content=p.node.Contents();if(!content||(typeof content.size==='function'&&content.size()===0))return;const emb=await d.embedPage(p,pGeom.box),scale=Math.min(cw/pGeom.w,ch/pGeom.h),w=pGeom.w*scale,h=pGeom.h*scale,x=cx+(cw-w)/2,y=cy+(ch-h)/2,r=pGeom.r;sheet.drawPage(emb,{x:x+(r===180||r===270?w:0),y:y+(r===90||r===180?h:0),width:emb.width*scale,height:emb.height*scale,rotate:degrees((360-r)%360)});}
async function makeBooklet(s){const a=s.files[0],ids=pageIndices(s,a),d=await fresh(),pad=num(s.margin,true)*72/25.4;
 const [ph,pw]=({a4:[595.27559,841.88976],a5:[419.52756,595.27559],letter:[612,792]})[s.paperSize];if(!Number.isFinite(pad)||pad<0||pad>45*72/25.4)throw fail('الهامش لازم يكون من ٠ إلى ٤٥ مم.');
 const n=Math.ceil(ids.length/4)*4,padded=Array.from({length:n},(_,i)=>ids[i]??null),gutter=7,cw=(pw-2*pad-gutter)/2,ch=ph-2*pad;
 for(let i=0;i<n/4;i++)for(const pair of [[n-1-2*i,2*i],[2*i+1,n-2-2*i]]){if(s.binding==='rtl')pair.reverse();const sheet=d.addPage([pw,ph]);for(let j=0;j<2;j++){const id=padded[pair[j]];if(id!==null)await drawFitted(d,sheet,a.doc.getPage(id),pad+j*(cw+gutter),pad,cw,ch);}}
 return {data:await d.save(SAVE),n:d.getPageCount(),blank:n-ids.length};}
async function batches(s){const a=s.files[0],k=num(s.chunk);if(!Number.isInteger(k)||k<1||k>250)throw fail('اكتب عدد صحيح من ١ لحد ٢٥٠ صفحة.');const ids=a.doc.getPageIndices(),out=[];if(Math.ceil(ids.length/k)>80)throw fail('اختار حجم دفعة أكبر؛ الحد ٨٠ ملف ناتج.');let total=0;for(let i=0;i<ids.length;i+=k){const part=ids.slice(i,i+k),d=await copy(a.doc,part),bytes=await d.save(SAVE);total+=bytes.length;if(total>95*MiB)throw fail('حجم الدفعات أكبر من ٩٥ ميجابايت. جرّب دفعات أكبر أو قلّل حجم الأصل.');out.push({name:`Pages-${String(i+1).padStart(3,'0')}-${String(i+part.length).padStart(3,'0')}.pdf`,bytes});}return out;}
async function pageNote(s){const a=s.files[0],d=await original(a),ids=pageIndices(s,a,true),label=s.note.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim();if(!label)throw fail('اكتب الملاحظة اللي هتظهر على الصفحة.');
 const c=labelCanvas(label),ctx=c.getContext('2d'); ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#fff2b7';ctx.fillRect(0,0,c.width,c.height);const blob=await canvasBlob(c,'image/png'),png=await d.embedPng(await blob.arrayBuffer());c.width=c.height=1;
 for(const id of ids){const p=d.getPage(id),g=shownPage(p),aspect=png.width/png.height,h=Math.min(g.h*.09,29/g.unit,g.w*.84/aspect),w=h*aspect,x=(g.w-w)/2,m=Math.min(g.h*.05,14/g.unit),y=s.notePlace==='top'?g.h-h-m:m;p.drawImage(png,{...g.at(x,y),width:w,height:h,rotate:degrees(g.r)});}return {data:await d.save(SAVE),n:a.pages};}
let ocrBundle;
function lazyScript(path){return new Promise((ok,no)=>{const s=el('script');s.src=path;s.onload=ok;s.onerror=()=>no(fail('ملفات OCR المحلية ناقصة. فكّ الـZIP كله من جديد.'));document.head.append(s);});}
async function readyOCR(){if(!ocrBundle)ocrBundle=Promise.all([lazyScript('vendor/tesseract.min.js'),lazyScript('vendor/offline-ocr.js')]).catch(e=>{ocrBundle=null;throw e;});await ocrBundle;if(!window.Tesseract||!window.ToolboxOCR||!Uint8Array.fromBase64)throw fail('OCR محتاج Chrome حديث وملفات المجلد كاملة.');}
async function recognize(s,makeSearchable=false){const a=s.files[0],ids=a.doc?pageIndices(s,a):[null],api=globalThis.PDFRender;if(ids.length>12)throw fail('اختار ١٢ صفحة أو أقل في كل مرة.');await readyOCR();const models=Object.fromEntries(s.ocrLang.split('+').map(code=>[code,ToolboxOCR.models[code]]));
 const workerHeader='const localOCRData='+JSON.stringify(models)+';self.fetch=async resource=>{const u=String(resource);const pre="data:application/octet-stream;base64,";if(u.startsWith(pre))return new Response(Uint8Array.fromBase64(u.slice(pre.length)),{headers:{"Content-Type":"application/wasm"}});const m=/^https:\\/\\/offline.invalid\\/models\\/(ara|eng)\\.traineddata\\.gz$/.exec(u);if(m&&localOCRData[m[1]])return new Response(Uint8Array.fromBase64(localOCRData[m[1]]));throw Error("OCR network is disabled");};';
 const url=URL.createObjectURL(new Blob([workerHeader,'\n',ToolboxOCR.source],{type:'text/javascript'}));let worker,task,guard,failWorker;
 const workerFault=new Promise((_,reject)=>{failWorker=reject;});
 const lifetime=new Promise((_,reject)=>{guard=setTimeout(()=>reject(fail('OCR أخد وقت أطول من الحد. جرّب صفحات أقل أو صورة أوضح.')),180000);});const safe=x=>Promise.race([x,lifetime,workerFault]);
 try{outMessage('بجهّز OCR واللغة محليًا…');const boot=Tesseract.createWorker(s.ocrLang,1,{workerPath:url,workerBlobURL:false,langPath:'https://offline.invalid/models',cacheMethod:'none',errorHandler:e=>failWorker(Error(String(e)))});boot.then(w=>{if(!guard)w.terminate();}).catch(()=>{});worker=await safe(boot);await safe(worker.setParameters({tessedit_pageseg_mode:s.ocrLayout==='auto'?'3':'6',user_defined_dpi:'220'}));const result=[];let found=0,skipped=0;let doc=null;const target=makeSearchable?await original(a):null;
  if(a.doc){task=await renderTask(a,api);doc=await task.promise;}
  for(const [i,id] of ids.entries()){outMessage('OCR محلي: صفحة '+fmt(i+1)+' من '+fmt(ids.length)+'…');let can,p,u;
   try{if(doc){p=await doc.getPage(id+1);if(makeSearchable&&await hasNativeText(p)){skipped++;continue;}const orig=p.getViewport({scale:1});const scale=Math.min(220/72,4300/Math.max(orig.width,orig.height),Math.sqrt(10e6/(orig.width*orig.height)));if(!Number.isFinite(scale)||scale<.05)throw fail('الصفحة أكبر من الحد المتاح لـOCR.');const v=p.getViewport({scale});can=el('canvas');can.width=Math.max(1,Math.ceil(v.width));can.height=Math.max(1,Math.ceil(v.height));await p.render({canvas:can,canvasContext:can.getContext('2d',{alpha:false}),viewport:v,annotationMode:api.AnnotationMode.DISABLE,background:'#fff'}).promise;}
    else{u=URL.createObjectURL(a.file);const img=await loadImg(u);can=canvas(img,Math.min(4300,Math.floor(Math.max(a.w,a.h)*Math.sqrt(10e6/(a.w*a.h)))));}
    const img=new Uint8Array(await (await canvasBlob(can,'image/png')).arrayBuffer());const {data}=await safe(makeSearchable?worker.recognize(img,{pdfTextOnly:true},{text:true,pdf:true}):worker.recognize(img));const text=(data.text||'').trim();if(text){found++;if(makeSearchable){if(!data.pdf?.length)throw fail('ماقدرناش نجهّز طبقة النص. الملف الأصلي زي ما هو.');await overlayTextLayer(target,id,data.pdf);}}result.push('['+(doc?'صفحة '+fmt(id+1):'صورة')+']\n'+(text||'[OCR ما قدرش يقرأ نص]'));
   }finally{if(u)URL.revokeObjectURL(u);if(can)can.width=can.height=1;if(p)p.cleanup();}
  }if(makeSearchable&&skipped===ids.length)throw fail('الصفحات المختارة فيها نص موجود أصلًا. ما عملناش طبقة مكررة.');if(!found)throw fail('OCR ما قدرش يقرأ نص. اختار اللغة الصح وجرّب صورة مستقيمة وأوضح.');if(makeSearchable)return {data:await target.save(SAVE),found,n:ids.length,skipped};return {data:new Blob(['\uFEFF'+result.join('\r\n\r\n').replace(/(?<!\r)\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}),found,n:result.length};
 }catch(e){if(/[\u0600-\u06ff]/.test(e.message||''))throw e;throw fail('OCR ما اشتغلش مع الملف ده. تأكد إنك فتحت المجلد كامل في Chrome حديث، وجرّب صورة أوضح.');}finally{clearTimeout(guard);guard=null;if(worker)await worker.terminate();URL.revokeObjectURL(url);if(task)await task.destroy();}}
async function hasNativeText(p){const {items}=await p.getTextContent();return items.some(x=>typeof x.str==='string'&&/[\p{L}\p{N}]/u.test(x.str));}
async function overlayTextLayer(target,id,pdf){const page=target.getPage(id),g=shownPage(page),src=await PDFDocument.load(pdf,{updateMetadata:false,throwOnInvalidObject:true});if(src.getPageCount()!==1)throw fail('طبقة النص الناتجة مش صالحة.');const [form]=await target.embedPdf(src,[0]);page.drawPage(form,{...g.at(0,0),width:g.w,height:g.h,rotate:degrees(g.r)});}
function scanCanvas(w,h){const c=el('canvas');c.width=w;c.height=h;return c;}
function y601(r,g,b){return (r*77+g*150+b*29)>>8;}
function scanHistogram(c){const sample=scanCanvas(Math.max(1,Math.min(c.width,480)),Math.max(1,Math.round(c.height*Math.min(1,480/c.width,520/c.height)))),ratio=Math.min(1,480/c.width,520/c.height);sample.width=Math.max(1,Math.round(c.width*ratio));sample.height=Math.max(1,Math.round(c.height*ratio));const ctx=sample.getContext('2d',{alpha:false,willReadFrequently:true});ctx.imageSmoothingQuality='high';ctx.drawImage(c,0,0,sample.width,sample.height);const z=ctx.getImageData(0,0,sample.width,sample.height).data,hist=new Uint32Array(256);for(let i=0;i<z.length;i+=4)hist[y601(z[i],z[i+1],z[i+2])]++;return {hist,z,w:sample.width,h:sample.height};}
function quantile(hist,n,q){let sum=0;for(let i=0;i<hist.length;i++){sum+=hist[i];if(sum>=q*n)return i;}return 255;}
function scanAngle(c){const {hist,z,w,h}=scanHistogram(c),n=w*h,white=quantile(hist,n,.90),inkCut=Math.min(172,white-42);if(white<115)return 0;const xset=[],yset=[],pad=Math.max(3,Math.floor(Math.min(w,h)*.055));
 for(let y=pad;y<h-pad;y++)for(let x=pad;x<w-pad;x++){const i=4*(y*w+x);if(y601(z[i],z[i+1],z[i+2])<inkCut){xset.push(x-w/2);yset.push(y-h/2);}}
 if(xset.length<n*.005||xset.length>n*.31)return 0;const a0=Math.ceil(Math.hypot(w,h)/2)+3;
 const score=a=>{const rad=a*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad),bins=new Float64Array(a0*2+3);for(let i=0;i<xset.length;i++){const y=a0+yset[i]*c+xset[i]*s,k=Math.floor(y),f=y-k;bins[k]+=1-f;bins[k+1]+=f;}let value=0;for(let i=1;i<bins.length;i++)value+=(bins[i]-bins[i-1])**2;return value;};
 const base=score(0);let best=0,value=base;for(let a=-8;a<=8;a+=.5){const v=score(a);if(v>value){best=a;value=v;}} if(!best||Math.abs(best)>=8||value<base*1.23)return 0;
 const coarse=best;for(let a=coarse-.4;a<=coarse+.401;a+=.1){const v=score(a);if(v>value){best=a;value=v;}}return Math.round(best*10)/10;
}
function scanPortrait(c,angle,profile){const out=scanCanvas(c.width,c.height),ctx=out.getContext('2d',{alpha:false,willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,out.width,out.height);const a=angle*Math.PI/180,co=Math.abs(Math.cos(a)),si=Math.abs(Math.sin(a)),w=c.width,h=c.height,fit=Math.min(w/(co*w+si*h),h/(si*w+co*h),1);ctx.translate(w/2,h/2);ctx.rotate(a);ctx.scale(fit,fit);ctx.drawImage(c,-w/2,-h/2);ctx.resetTransform();
 const {hist,w:sw,h:sh}=scanHistogram(out),tot=sw*sh,white=quantile(hist,tot,.88),black=quantile(hist,tot,.018),b=Math.min(black,110),span=Math.max(white-b,68),mid=Math.min(190,Math.max(95,b+span*.62));const mat=ctx.getImageData(0,0,w,h),v=mat.data;
 for(let i=0;i<v.length;i+=4){const y=y601(v[i],v[i+1],v[i+2]);if(profile==='color'){const add=Math.min(28,Math.max(0,247-white))*Math.min(1,Math.max(0,(y-78)/135));for(let j=0;j<3;j++)v[i+j]=Math.min(255,v[i+j]+add);}else{const gray=profile==='bw'?(y>=mid?255:0):Math.min(255,Math.max(0,(y-b)*255/span));v[i]=v[i+1]=v[i+2]=gray;}}
 ctx.putImageData(mat,0,0);return out;}
async function cleanScan(s){const a=s.files[0],ids=a.doc?pageIndices(s,a):[null];if(ids.length>20)throw fail('اختار ٢٠ صفحة ممسوحة أو أقل في المرة.');const api=globalThis.PDFRender;const d=await fresh();let task,total=0,adjusted=0;const marks='٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹';const ang=s.manualAngle.trim().replace(/[٠-٩۰-۹]/g,c=>String(marks.indexOf(c)%10)).replace(/[٫,]/g,'.').replace(/[–−]/g,'-');const manual=(/^[+-]?[0-8](?:\.[0-9])?$/.test(ang)&&Math.abs(Number(ang))<=8)?Number(ang):NaN;if(s.deskew==='manual'&&!Number.isFinite(manual))throw fail('اكتب زاوية من -٨ إلى +٨، مثال: -2.5.');
 try{let doc=null;if(a.doc){task=await renderTask(a,api);doc=await task.promise;}
  for(const [i,id] of ids.entries()){outMessage('بننضّف '+fmt(i+1)+' من '+fmt(ids.length)+'…');let c,p,u,o,w,h;
   try{if(doc){p=await doc.getPage(id+1);if(await hasNativeText(p))throw fail('الصفحة '+fmt(id+1)+' فيها نص موجود. عشان ما نضيّعوش، اختار صفحات ممسوحة بس. ما نزلناش نسخة.');const v1=p.getViewport({scale:1});[w,h]=[v1.width,v1.height];const ratio=Math.min(3,3600/Math.max(w,h),Math.sqrt(8e6/(w*h)));if(!Number.isFinite(ratio)||ratio<.05||w>14400||h>14400)throw fail('مقاس الصفحة كبير جدًا للتنضيف.');const v=p.getViewport({scale:ratio});c=scanCanvas(Math.max(1,Math.ceil(v.width)),Math.max(1,Math.ceil(v.height)));await p.render({canvas:c,canvasContext:c.getContext('2d',{alpha:false}),viewport:v,annotationMode:api.AnnotationMode.DISABLE,background:'#fff'}).promise;}
    else{u=URL.createObjectURL(a.file);const im=await loadImg(u);const max=Math.min(3600,Math.floor(Math.max(a.w,a.h)*Math.sqrt(8e6/(a.w*a.h))));c=canvas(im,max);const fit=Math.min(595.27559/c.width,841.88976/c.height);w=c.width*fit;h=c.height*fit;}
    const angle=s.deskew==='manual'?manual:s.deskew==='auto'?scanAngle(c):0;if(Math.abs(angle)>=.2)adjusted++;o=scanPortrait(c,angle,s.scanPalette);const data=await canvasBlob(o,'image/png');total+=data.size;if(total>90*MiB)throw fail('الناتج بعد التنضيف عدى ٩٠ ميجابايت. اختار صفحات أقل.');const png=await d.embedPng(await data.arrayBuffer());d.addPage([w,h]).drawImage(png,{x:0,y:0,width:w,height:h});
   }finally{if(c)c.width=c.height=1;if(o)o.width=o.height=1;if(p)p.cleanup();if(u)URL.revokeObjectURL(u);}
  }return {bytes:await d.save(SAVE),n:ids.length,adjusted};
 }finally{if(task)await task.destroy();}}
const cmpEsc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stripBidi=value=>String(value).replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'');
async function compareText(page){if(!page)return null;const {items}=await page.getTextContent();const text=stripBidi(items.map(x=>typeof x.str==='string'?x.str+(x.hasEOL?'\n':' '):'').join('')).normalize('NFC').replace(/[ \t]+/g,' ').trim();if(text.length>200000)throw fail('طبقة النص في صفحة أكبر من الحد. اختار صفحات تانية.');return text;}
function cmpPreview(c,mime,max){const scale=Math.min(1,max/Math.max(c.width,c.height));if(scale>=1)return c.toDataURL(mime,.84);const d=scanCanvas(Math.max(1,Math.ceil(c.width*scale)),Math.max(1,Math.ceil(c.height*scale)));try{const ctx=d.getContext('2d',{alpha:false});ctx.imageSmoothingQuality='high';ctx.drawImage(c,0,0,d.width,d.height);return d.toDataURL(mime,.84);}finally{d.width=d.height=1;}}
async function comparePair(A,B,api,preview){let ta,tb,ca,cb,ma;try{
  [ta,tb]=await Promise.all([compareText(A),compareText(B)]);
  const caseText=!A||!B?'missing':!ta&&!tb?'none':!ta||!tb?'one':ta.replace(/\s+/gu,' ')===tb.replace(/\s+/gu,' ')?'same':'changed';
  const va=A?.getViewport({scale:1}),vb=B?.getViewport({scale:1});const w=Math.max(va?.width||0,vb?.width||0),h=Math.max(va?.height||0,vb?.height||0);
  if(!Number.isFinite(w*h)||w<1||h<1)throw fail('فيه مقاس صفحة مش مدعوم في المقارنة.');
  const scale=Math.min(96/72,1450/Math.max(w,h),Math.sqrt(1400000/(w*h)));if(scale<.02)throw fail('صفحة كبيرة جدًا للمقارنة.');const W=Math.ceil(w*scale),H=Math.ceil(h*scale);
  async function paint(page){if(!page)return null;const c=scanCanvas(W,H),ctx=c.getContext('2d',{alpha:false,willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);try{const v=page.getViewport({scale});await page.render({canvas:c,canvasContext:ctx,viewport:v,annotationMode:api.AnnotationMode.DISABLE,background:'#fff'}).promise;return c;}catch(e){c.width=c.height=1;throw e;}}
  ca=await paint(A);cb=await paint(B);let changes=0,movedSize=!!(va&&vb&&(Math.abs(va.width-vb.width)>.01||Math.abs(va.height-vb.height)>.01));const avg=W*H;
  if(ca&&cb){const px=ca.getContext('2d').getImageData(0,0,W,H).data,py=cb.getContext('2d').getImageData(0,0,W,H).data;let cnt=0,cc,ctx;
   if(preview){ma=scanCanvas(W,H);ctx=ma.getContext('2d',{alpha:false});cc=ctx.createImageData(W,H);}
   for(let i=0;i<px.length;i+=4){const r=Math.max(Math.abs(px[i]-py[i]),Math.abs(px[i+1]-py[i+1]),Math.abs(px[i+2]-py[i+2]));if(r>=12)cnt++;if(cc){const mean=Math.round(223+.125*(px[i]+px[i+1]+px[i+2])/3);cc.data[i]=r>=12?185:mean;cc.data[i+1]=r>=12?24:mean;cc.data[i+2]=r>=12?68:mean;cc.data[i+3]=255;}}
   changes=cnt;if(ctx)ctx.putImageData(cc,0,0);
  }
  return {caseText,casePicture:!A||!B?'missing':(changes||movedSize)?'changed':'same',movedSize,changes,avg,a:ta,b:tb,
   prevA:preview&&ca?cmpPreview(ca,'image/jpeg',630):'',prevB:preview&&cb?cmpPreview(cb,'image/jpeg',630):'',prevM:preview&&ma&&changes?cmpPreview(ma,'image/png',730):''};
 }finally{for(const c of [ca,cb,ma])if(c)c.width=c.height=1;for(const p of [A,B])if(p)p.cleanup();}}
function compareExcerpt(a,b){const aa=a||'',bb=b||'';let start=0;while(start<Math.min(aa.length,bb.length)&&aa[start]===bb[start])start++;const lo=Math.max(0,start-55),hi=start+265;return [aa,bb].map(t=>t?((lo?'…':'')+t.slice(lo,hi)+(t.length>hi?'…':'')):'');}
async function comparePDFs(s){const [a,b]=s.files,api=globalThis.PDFRender,high=Math.max(a.pages,b.pages);if(!api||!globalThis.pdfjsWorker||!globalThis.toolboxRenderData)throw fail('ملفات معاينة PDF المحلية ناقصة. فكّ المجلد كله.');if(high>12&&!s.range.trim())throw fail('اختار لحد ١٢ صفحة في المرة، مثال: 1-4, 9.');const ids=s.range.trim()?genericRange(s.range,high).flat():Array.from({length:high},(_,i)=>i);
 if(ids.length>12)throw fail('اختار ١٢ صفحة أو أقل في المقارنة الواحدة.');let qa,qb,out=[],coun={picture:0,text:0,unavailable:0,missing:0};
 const img=(data,desc)=>data?`<img src="${data}" alt="${cmpEsc(desc)}" loading="lazy">`:'<p class="absent">الصفحة مش موجودة في النسخة دي.</p>';
 const preview=s.compareMode!=='summary',examples=s.compareMode==='both';
 try{qa=await renderTask(a,api);qb=await renderTask(b,api);const [da,db]=await Promise.all([qa.promise,qb.promise]);for(const [i,id] of ids.entries()){outMessage('بنقارن '+fmt(i+1)+' من '+fmt(ids.length)+'…');const [p,q]=await Promise.all([id<a.pages?da.getPage(id+1):null,id<b.pages?db.getPage(id+1):null]);const x=await comparePair(p,q,api,preview);
   if(x.casePicture==='changed')coun.picture++;if(x.caseText==='changed')coun.text++;if(['none','one'].includes(x.caseText))coun.unavailable++;if(x.casePicture==='missing')coun.missing++;
   const labels={same:'النص المستخرج متطابق بعد تسوية المسافات',changed:'فيه اختلاف في النص المستخرج',none:'مفيش نص في النسختين للمقارنة',one:'النص موجود في نسخة واحدة؛ الفرق النصي مش قابل للحسم',missing:'الصفحة ناقصة من نسخة'};
   const photo=x.casePicture==='same'?'ما بانش فرق بصري بالإعداد ده':x.casePicture==='missing'?'الصفحة ناقصة من نسخة':'فرق بصري ظاهر';
   const ff=x.changes/Math.max(1,x.avg),metric=x.changes?(ff<.0001?'أقل من ٠٫٠١٪ من معاينة البكسلات':new Intl.NumberFormat('ar-EG',{style:'percent',maximumFractionDigits:2}).format(ff)+' من معاينة البكسلات'):'';
   const [sa,sb]=compareExcerpt(x.a,x.b);const snippets=examples&&['changed','one'].includes(x.caseText)?`<div class="snips"><div><strong>مقتطف من <bdi>A</bdi></strong><p dir="auto">${sa?cmpEsc(sa):'لا نص مستخرج.'}</p></div><div><strong>مقتطف من <bdi>B</bdi></strong><p dir="auto">${sb?cmpEsc(sb):'لا نص مستخرج.'}</p></div></div>`:'';
   const figs=preview?`<div class="figs"><figure><figcaption>نسخة <bdi>A</bdi></figcaption>${img(x.prevA,'معاينة الصفحة قبل')}</figure><figure><figcaption>نسخة <bdi>B</bdi></figcaption>${img(x.prevB,'معاينة الصفحة بعد')}</figure>${x.prevM?`<figure class="map"><figcaption>الفروق بالبُرغندي</figcaption>${img(x.prevM,'خريطة أماكن تغيّر البكسلات')}</figure>`:''}</div>`:'';
   out.push(`<section data-page="${id+1}" data-text="${x.caseText}" data-visual="${x.casePicture}"><h2>الصفحة ${fmt(id+1)}</h2><div class="pair"><div><b>الصورة</b><p>${photo}${x.movedSize?' · مقاس الورق أو اتجاهه مختلف':''}${metric?' · '+metric:''}</p></div><div><b>النص</b><p>${labels[x.caseText]}</p></div></div>${snippets}${figs}</section>`);
  }
 }finally{if(qa)await qa.destroy().catch(()=>{});if(qb)await qb.destroy().catch(()=>{});}
 const name=x=>cmpEsc(stripBidi(x.file.name));const count=(n,label)=>`<div><strong>${fmt(n)}</strong><span>${label}</span></div>`;
 const report=`<!doctype html><html lang="ar-EG" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><meta name="robots" content="noindex,nofollow"><title>تقرير مقارنة PDF</title><style>*{box-sizing:border-box}:root{--ink:#242822;--text:#434440;--paper:#fff;--green:#246052;--line:#d5ddd8}body{background:#f4efec;color:var(--ink);font:16px/1.67 Tahoma,Arial,sans-serif;margin:0}.wrap{max-width:1100px;margin:auto;padding:22px 14px 40px}.header,section{border:1px solid var(--line);border-radius:14px;padding:16px;background:#fff}.header{border-top:5px solid var(--green)}h1{font-size:clamp(28px,5vw,46px);line-height:1.12;margin:5px 0 12px}h2{font-size:22px;margin:0 0 10px}.k{color:var(--green);font-weight:700;margin:0}.pair,.figs,.snips,.nums{display:grid;gap:9px}.pair>div,.snips>div,.nums>div{background:#eff6f2;border:1px solid #dae8e0;padding:8px 10px;border-radius:7px;min-width:0}.nums strong{display:block;font-size:27px;color:var(--green)}.nums span{display:block;font-size:13px}.pair p,.snips p{margin:3px 0 0}.snips{margin-block-start:9px}.snips p{white-space:pre-wrap;overflow-wrap:anywhere}.files{display:grid;gap:4px;padding:0;list-style:none}.files li{overflow-wrap:anywhere}section{margin-block-start:11px}figure{margin:8px 0 0;min-width:0}figcaption{font-size:14px;font-weight:700;margin-block-end:5px}img{max-width:100%;height:auto;border:1px solid var(--line);display:block;background:white}.absent{color:#6a4548}.muted,footer{font-size:13px;color:var(--text);margin:8px 0}footer{margin-block-start:16px}@media(min-width:650px){.pair,.snips,.figs{grid-template-columns:repeat(2,minmax(0,1fr))}.nums{grid-template-columns:repeat(4,minmax(0,1fr))}.map{grid-column:1/-1;max-width:73%}.header,section{padding:22px}}</style><main class="wrap"><div class="header"><p class="k">صندوق PDF أوفلاين · ${fmt(ids.length)} صفحات مختارة</p><h1>تقرير مقارنة PDF</h1><ul class="files"><li><bdi>A</bdi> · <bdi>${name(a)}</bdi> (${fmt(a.pages)} صفحة)</li><li><bdi>B</bdi> · <bdi>${name(b)}</bdi> (${fmt(b.pages)} صفحة)</li></ul><div class="nums">${count(coun.picture,'صفحات فيها فرق بصري')}${count(coun.text,'صفحات اختلف فيها النص المستخرج')}${count(coun.unavailable,'صفحات النص فيها غير قابل للحسم')}${count(coun.missing,'صفحات ناقصة من نسخة')}</div><p class="muted">المقارنة بنفس رقم الصفحة، مش مطابقة ذكية. الصفحة المضافة ممكن تزحزح المقارنة اللي بعدها. العرض على شبكة واحدة حتى ٩٦ بكسل/بوصة، وبحدّ حجم للصفحات الكبيرة؛ الفرق الخفيف جدًا أو التعليقات التفاعلية ممكن ما يظهرش. المقارنة النصية تستخدم طبقة النص فقط وبتهمل المسافات؛ دي مش OCR ولا حكم إن الملفين متطابقين بالكامل.</p></div>${out.join('')}<footer>اتعمل على الجهاز من غير رفع. التقرير نسخة مستقلة، وقد يحتوي على صور أو مقتطفات من مستنداتك حسب الإعداد.</footer></main></html>`;
 return {report:new Blob([report],{type:'text/html;charset=utf-8'}),n:ids.length};}

const xmlEsc=value=>String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffe\uffff\u202a-\u202e\u2066-\u2069]/gu,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const wordTw=x=>Math.max(0,Math.round(x*20));const cap=(x,a,b)=>Math.min(b,Math.max(a,x));const dRtl=s=>{const m=s.match(/\p{L}/u);return !!(m&&/[\u0590-\u08ff]/u.test(m[0]));};
async function ocrForWord(lang){await readyOCR();const models=Object.fromEntries(lang.split('+').map(code=>[code,ToolboxOCR.models[code]]));
 const header='const localOCRData='+JSON.stringify(models)+';self.fetch=async resource=>{const u=String(resource);const pre="data:application/octet-stream;base64,";if(u.startsWith(pre))return new Response(Uint8Array.fromBase64(u.slice(pre.length)),{headers:{"Content-Type":"application/wasm"}});const m=/^https:\\/\\/offline.invalid\\/models\\/(ara|eng)\\.traineddata\\.gz$/.exec(u);if(m&&localOCRData[m[1]])return new Response(Uint8Array.fromBase64(localOCRData[m[1]]));throw Error("OCR network is disabled");};';
 const url=URL.createObjectURL(new Blob([header,'\n',ToolboxOCR.source],{type:'text/javascript'}));let stop,worker,timer,error;
 const fault=new Promise((_,reject)=>{error=reject;});const max=new Promise((_,reject)=>{timer=setTimeout(()=>reject(fail('OCR أخد وقت أطول من الحد. اختار صفحات أقل أو صورة أوضح.')),120000);});const safe=p=>Promise.race([p,fault,max]);
 function close(){if(stop)return;stop=true;clearTimeout(timer);if(worker)worker.terminate();URL.revokeObjectURL(url);}
 try{const pending=Tesseract.createWorker(lang,1,{workerPath:url,workerBlobURL:false,langPath:'https://offline.invalid/models',cacheMethod:'none',errorHandler:e=>error(Error(String(e)))});pending.then(w=>{if(stop)w.terminate();}).catch(()=>{});worker=await safe(pending);await safe(worker.setParameters({tessedit_pageseg_mode:'11',user_defined_dpi:'220'}));return {worker,safe,close};}catch(e){close();throw e;}}
function wordGrid(canvas,w,h){const small=scanCanvas(Math.max(1,Math.round(canvas.width*Math.min(1,900/canvas.width,1050/canvas.height))),Math.max(1,Math.round(canvas.height*Math.min(1,900/canvas.width,1050/canvas.height))));let mat;
 try{const ctx=small.getContext('2d',{alpha:false,willReadFrequently:true});ctx.drawImage(canvas,0,0,small.width,small.height);const sw=small.width,sh=small.height;mat=ctx.getImageData(0,0,sw,sh).data;const dark=(x,y)=>{const i=4*(y*sw+x);return y601(mat[i],mat[i+1],mat[i+2])<125;};
  const runs=[];for(let y=3;y<sh-3;y++){let start=-1,last=-9,best=0,from=0,to=0;for(let x=3;x<sw-3;x++){if(dark(x,y)){if(x-last>3)start=x;last=x;if(x-start>best){best=x-start;from=start;to=last;}}}if(best>=sw*.22)runs.push({y,l:from,r:to});}
  const groups=[];for(const row of runs){const g=groups.find(q=>Math.abs(row.l-q[0].l)<=Math.max(5,sw*.014)&&Math.abs(row.r-q[0].r)<=Math.max(5,sw*.014));if(g)g.push(row);else groups.push([row]);}
  for(const list of groups.sort((a,b)=>b.length-a.length)){if(list.length<3)continue;const y0=[];for(const r of list){if(!y0.length||r.y-y0.at(-1).at(-1)>3)y0.push([r.y]);else y0.at(-1).push(r.y);}let ys=y0.map(g=>Math.round(g.reduce((a,b)=>a+b,0)/g.length));if(ys.length<3||ys.length>24||ys.some((v,i)=>i&&v-ys[i-1]<sh*.013))continue;
   const left=Math.round(list.reduce((n,v)=>n+v.l,0)/list.length),right=Math.round(list.reduce((n,v)=>n+v.r,0)/list.length),top=ys[0],bottom=ys.at(-1);if(bottom-top<sh*.055)continue;
   const v0=[];for(let x=Math.max(2,left-4);x<=Math.min(sw-3,right+4);x++){let yes=0;for(let y=top;y<=bottom;y++){if(dark(x,y)||dark(x-1,y)||dark(x+1,y))yes++;}if(yes/(bottom-top+1)>.79){if(!v0.length||x-v0.at(-1).at(-1)>3)v0.push([x]);else v0.at(-1).push(x);}}
   const xs=v0.map(g=>Math.round(g.reduce((a,b)=>a+b,0)/g.length));if(xs.length<3||xs.length>9||Math.abs(xs[0]-left)>7||Math.abs(xs.at(-1)-right)>7||xs.some((v,i)=>i&&v-xs[i-1]<sw*.052))continue;
   return {x:xs.map(v=>v*w/sw),y:ys.map(v=>v*h/sh)};
  }return null;
 }finally{small.width=small.height=1;}}
function stripGridRaster(canvas,g,w,h){if(!g)return;const ctx=canvas.getContext('2d');const sx=canvas.width/w,sy=canvas.height/h;ctx.fillStyle='#fff'; const l=g.x[0]*sx,r=g.x.at(-1)*sx,t=g.y[0]*sy,b=g.y.at(-1)*sy;for(const y of g.y)ctx.fillRect(l-4,y*sy-3,r-l+8,7);for(const x of g.x)ctx.fillRect(x*sx-3,t-4,7,b-t+8);}
function wordFont(f){const name=String(f?.name||f?.fallbackName||'');return {name:/Courier|Mono/i.test(name)?'Courier New':/Times|Serif|Roman/i.test(name)&&!/sans/i.test(name)?'Times New Roman':'Arial',bold:!!f?.bold||/bold|black|semibold/i.test(name),italic:!!f?.italic||/italic|oblique/i.test(name)};}
function wordText(s){return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffe\uffff\u202a-\u202e\u2066-\u2069]/gu,'').trim();}
function wordNative(raw,p,v){const entries=[];let skipped=0;const r=v.transform;
 for(const item of raw.items){const s=wordText(item.str??'');if(!s||!item.transform)continue;const a=item.transform;const x=r[0]*a[4]+r[2]*a[5]+r[4],baseline=r[1]*a[4]+r[3]*a[5]+r[5];const ax=r[0]*a[0]+r[2]*a[1],ay=r[1]*a[0]+r[3]*a[1],sy=r[1]*a[2]+r[3]*a[3];if(!Number.isFinite(x+baseline+ax+ay+sy)||Math.abs(ay)>Math.abs(ax)*.15||ax<=0){skipped++;continue;}
  const pt=cap(Math.abs(sy)||item.height||11,6,69),wd=Math.max(2,item.width*Math.abs(v.scale));if(x<-.5||x>v.width||baseline<-1||baseline>v.height+3){skipped++;continue;}let font;try{font=p.commonObjs.get(item.fontName);}catch{}const fallback=raw.styles[item.fontName]?.fontFamily;entries.push({s,x,y:baseline-pt*.85,w:wd,h:pt,pt,dir:item.dir||'',font:wordFont(font||{name:fallback})});
 }return {entries,skipped,low:0};}
function wordOCR(tsv,w,h,canvas){const rows=[];let low=0;const sx=w/canvas.width,sy=h/canvas.height;
 for(const line of String(tsv).split(/\r?\n/).slice(1)){const z=line.split('\t');if(!['5'].includes(z[0])||z.length<12)continue;const s=wordText(z.slice(11).join('\t'));const [x,y,a,b,c]=z.slice(6,11).map(Number);if(!s||![x,y,a,b,c].every(Number.isFinite)||a<1||b<1)continue;if(c<67)low++;
  rows.push({s,confidence:c,x:x*sx,y:y*sy,w:a*sx,h:b*sy,pt:cap(b*sy*1.14,7,46),dir:dRtl(s)?'rtl':/[A-Za-z]/.test(s)?'ltr':'',font:{name:'Arial',bold:false,italic:false}});
 }return {entries:rows,skipped:0,low};}
async function wordRetryCells(c,g,w,h,res,ocr){if(!g)return;const sx=c.width/w,sy=c.height/h,ctx=c.getContext('2d',{willReadFrequently:true}),rtl=mainDirection(res.entries),spots=[];
 for(let i=0;i<g.y.length-1;i++)for(let j=0;j<g.x.length-1;j++){const [l,r,t,b]=[g.x[j],g.x[j+1],g.y[i],g.y[i+1]];const old=res.entries.filter(e=>e.x+e.w/2>l&&e.x+e.w/2<r&&e.y+e.h*.56>t&&e.y+e.h*.56<b);
  if(old.length&&!(rtl&&i===0&&old.every(e=>!dRtl(e.s)&&e.confidence<65)))continue;
  const x=Math.ceil(l*sx)+8,y=Math.ceil(t*sy)+8,ww=Math.floor(r*sx)-x-8,hh=Math.floor(b*sy)-y-8;if(ww<24||hh<14)continue;
  const pixels=ctx.getImageData(x,y,ww,hh).data;let xmin=ww,xmax=0,ymin=hh,ymax=0,dark=0;
  for(let yy=0;yy<hh;yy++)for(let xx=0;xx<ww;xx++){const p=4*(yy*ww+xx);if(y601(pixels[p],pixels[p+1],pixels[p+2])<135){xmin=Math.min(xmin,xx);xmax=Math.max(xmax,xx);ymin=Math.min(ymin,yy);ymax=Math.max(ymax,yy);dark++;}}
  if(dark<20||xmax-xmin<7||ymax-ymin<7)continue;spots.push({old,x:x+xmin,y:y+ymin,ww:xmax-xmin+1,hh:ymax-ymin+1});}
 if(!spots.length)return;const pad=12;
 try{await ocr.safe(ocr.worker.setParameters({tessedit_pageseg_mode:'7'}));for(const a of spots.slice(0,8)){const temp=scanCanvas(a.ww+pad*2,a.hh+pad*2);try{const tctx=temp.getContext('2d',{alpha:false});tctx.fillStyle='#fff';tctx.fillRect(0,0,temp.width,temp.height);tctx.drawImage(c,a.x,a.y,a.ww,a.hh,pad,pad,a.ww,a.hh);const bytes=new Uint8Array(await (await canvasBlob(temp,'image/png')).arrayBuffer());const {data}=await ocr.safe(ocr.worker.recognize(bytes,{}, {text:true,tsv:true}));const retry=wordOCR(data.tsv,temp.width/sx,temp.height/sy,temp).entries.filter(e=>/[\p{L}\p{N}]/u.test(e.s));if(!retry.length)continue;
  const confidence=retry.reduce((a,e)=>a+e.confidence,0)/retry.length;if(confidence<55||a.old.length&&(!retry.some(e=>dRtl(e.s))||confidence<58))continue;
  if(a.old.length)res.entries=res.entries.filter(e=>!a.old.includes(e));for(const e of retry){e.x+=(a.x-pad)/sx;e.y+=(a.y-pad)/sy;res.entries.push(e);}
 }finally{temp.width=temp.height=1;}}}finally{await ocr.safe(ocr.worker.setParameters({tessedit_pageseg_mode:'11'}));}
 res.low=res.entries.filter(e=>e.confidence<67).length;}
function mainDirection(es){let r=0,l=0;for(const o of es){r+=(o.s.match(/[\u0621-\u064a\u066e-\u06d3]/gu)||[]).length;l+=(o.s.match(/[A-Za-z]/g)||[]).length;}return r>l;}
function textLines(arr){const ordered=arr.slice().sort((a,b)=>(a.y+a.h*.45)-(b.y+b.h*.45)||a.x-b.x),groups=[];
 for(const a of ordered){const place=groups.find(z=>Math.abs((a.y+a.h*.60)-z.middle)<=Math.max(2.7,Math.min(a.h,z.h)*.52));if(place)place.items.push(a);else groups.push({middle:a.y+a.h*.60,h:a.h,items:[a]});}
 return groups.map(z=>{const rtl=mainDirection(z.items),e=z.items.slice().sort((a,b)=>rtl?b.x-a.x:a.x-b.x),left=Math.min(...e.map(x=>x.x)),right=Math.max(...e.map(x=>x.x+x.w)),top=Math.min(...e.map(x=>x.y)),ht=Math.max(...e.map(x=>x.pt));return {rtl,e,left,right,top,ht};}).sort((a,b)=>a.top-b.top||a.left-b.left);}
function sourceInk(canvas,w,h,e){const ctx=canvas.getContext('2d',{willReadFrequently:true}),sx=canvas.width/w,sy=canvas.height/h,x=cap(Math.round(e.x*sx),0,canvas.width-1),y=cap(Math.round(e.y*sy),0,canvas.height-1),ww=cap(Math.ceil(e.w*sx),1,Math.min(1100,canvas.width-x)),hh=cap(Math.ceil(e.h*sy),1,Math.min(145,canvas.height-y));const px=ctx.getImageData(x,y,ww,hh).data;let red=0,green=0,blue=0,n=0;for(let i=0;i<px.length;i+=16){if(y601(px[i],px[i+1],px[i+2])<103){red+=px[i];green+=px[i+1];blue+=px[i+2];n++;}}
 if(n<6)return '202020';return [red,green,blue].map(x=>Math.min(180,Math.round(x/n)).toString(16).padStart(2,'0')).join('').toUpperCase();}
function wrun(word,opt,space=false){const pt=cap(word.pt*opt.scale,6,52),size=Math.round(pt*2),f=word.font,rtl=word.dir==='rtl'||dRtl(word.s);return `<w:r><w:rPr><w:rFonts w:ascii="${f.name}" w:hAnsi="${f.name}" w:cs="${f.name}"/>${f.bold||opt.large?'<w:b/><w:bCs/>':''}${f.italic?'<w:i/><w:iCs/>':''}<w:color w:val="${opt.color||'202020'}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/>${rtl?'<w:rtl/><w:lang w:bidi="ar-EG"/>':''}</w:rPr><w:t xml:space="preserve">${space?' ':''}${xmlEsc(word.s)}</w:t></w:r>`;}
function wp(line,prefs){const {left=0,right=0,topSpace=0,lineHeight,lineFont,scale=1,color,large,align}=prefs;const style=large?'Heading1':'Normal';return `<w:p><w:pPr><w:pStyle w:val="${style}"/>${line.rtl?'<w:bidi/>':''}<w:spacing w:before="${wordTw(topSpace)}" w:after="0" w:line="${wordTw(lineHeight)}" w:lineRule="atLeast"/><w:ind w:start="${wordTw(line.rtl?right:left)}" w:end="${wordTw(line.rtl?left:right)}"/><w:jc w:val="${line.rtl&&(align==='right'||!align)?'start':align||'left'}"/></w:pPr>${line.e.map((a,i)=>wrun({...a,pt:lineFont||a.pt},{color,scale,large},i>0)).join('')}</w:p>`;}
function wordTable(g,rows,o){const xs=g.x,ys=g.y;const pad=3.6,space=o.margin,tableW=wordTw(xs.at(-1)-xs[0]);const fill='<w:shd w:val="clear" w:fill="EAF1ED"/>';
 const cells=Array.from({length:ys.length-1},()=>Array.from({length:xs.length-1},()=>[]));for(const x of rows){const cx=x.x+x.w/2,cy=x.y+x.h*.56;const a=xs.findIndex((v,i)=>i<xs.length-1&&cx>=v&&cx<xs[i+1]),b=ys.findIndex((v,i)=>i<ys.length-1&&cy>=v&&cy<ys[i+1]);if(a>=0&&b>=0)cells[b][a].push(x);}
 const widths=xs.slice(1).map((x,i)=>Math.max(25,x-xs[i]));const borders=['top','left','bottom','right','insideH','insideV'].map(b=>`<w:${b} w:val="single" w:sz="6" w:color="61736B"/>`).join('');
 return `<w:tbl><w:tblPr><w:bidiVisual w:val="0"/><w:tblW w:w="${tableW}" w:type="dxa"/><w:jc w:val="left"/><w:tblInd w:w="${wordTw(xs[0]-space)}" w:type="dxa"/><w:tblBorders>${borders}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="72" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="72" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${widths.map(n=>`<w:gridCol w:w="${wordTw(n)}"/>`).join('')}</w:tblGrid>${cells.map((r,i)=>`<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="${wordTw(Math.max(15,ys[i+1]-ys[i]))}" w:hRule="atLeast"/></w:trPr>${r.map((col,j)=>{const lines=textLines(col);const first=lines[0],td=`<w:tcPr><w:tcW w:w="${wordTw(widths[j])}" w:type="dxa"/><w:vAlign w:val="center"/>${i===0?fill:''}</w:tcPr>`;
 return `<w:tc>${td}${lines.length?lines.map(line=>wp(line,{lineHeight:Math.max(8,Math.min(line.ht*1.22,24)),align:line.rtl?'right':'left',lineFont:Math.min(line.ht,17),large:false,color:'252525'})).join(''):'<w:p/>'}</w:tc>`;}).join('')}</w:tr>`).join('')}</w:tbl>`;
}
function blankGap(pt){return `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="${Math.max(20,wordTw(pt))}" w:lineRule="exact"/></w:pPr></w:p>`;}
function wordSection(w,h,m,last){return `<w:sectPr>${last?'':'<w:type w:val="nextPage"/>'}<w:pgSz w:w="${wordTw(w)}" w:h="${wordTw(h)}"${w>h?' w:orient="landscape"':''}/><w:pgMar w:top="${wordTw(m)}" w:right="${wordTw(m)}" w:bottom="${wordTw(m)}" w:left="${wordTw(m)}" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr>`;}
function wordPage(x,last){const {w,h,entries,g}=x,margin=18;const inside=e=>g&&e.x+e.w/2>=g.x[0]&&e.x+e.w/2<=g.x.at(-1)&&e.y+e.h*.55>=g.y[0]&&e.y+e.h*.55<=g.y.at(-1);const seq=textLines(entries.filter(a=>!inside(a))).map(o=>({kind:'line',top:o.top,o}));if(g)seq.push({kind:'table',top:g.y[0]});seq.sort((a,b)=>a.top-b.top);
 let cursor=margin,body='';const pts=entries.map(e=>e.pt).sort((a,b)=>a-b),middle=pts[Math.floor(pts.length/2)]||11;
 for(const it of seq){if(it.kind==='table'){const gap=cap(it.top-cursor,0,135);if(gap>1.5)body+=blankGap(gap);body+=wordTable(g,entries.filter(inside),{margin});cursor=Math.max(cursor,it.top)+g.y.at(-1)-g.y[0];continue;}
  const line=it.o;const width=line.right-line.left;const center=Math.abs((line.left+line.right)/2-w/2)<9&&width<w*.83;const lineH=cap(line.ht*1.16,8,62),large=line.ht>=15&&line.ht>middle*1.27;const topSpace=cap(it.top-cursor,0,135);
  const origin=line.rtl?cap(w-margin-line.right,0,w-margin*2-50):cap(line.left-margin,0,w-margin*2-50);const align=center?'center':line.rtl?'right':'left';
  body+=wp(line,{align,left:align==='left'?origin:0,right:align==='right'?origin:0,topSpace,lineHeight:lineH,color:line.e[0]?.ink,large});cursor=Math.max(cursor,it.top)+lineH;
 }
 if(!seq.length)body+=blankGap(2);
 const sect=wordSection(w,h,margin,last);return body+(last?sect:`<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/>${sect}</w:pPr></w:p>`);}
function writeDocx(pages){const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main',P='http://schemas.openxmlformats.org/package/2006/relationships',O='http://schemas.openxmlformats.org/officeDocument/2006/relationships';const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const files={
 '[Content_Types].xml':`${X}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
 '_rels/.rels':`${X}<Relationships xmlns="${P}"><Relationship Id="rId1" Type="${O}/officeDocument" Target="word/document.xml"/></Relationships>`,
 'word/_rels/document.xml.rels':`${X}<Relationships xmlns="${P}"><Relationship Id="rId1" Type="${O}/styles" Target="styles.xml"/></Relationships>`,
 'word/styles.xml':`${X}<w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:before="0"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:outlineLvl w:val="0"/></w:pPr></w:style></w:styles>`,
 'word/document.xml':`${X}<w:document xmlns:w="${W}"><w:body>${pages.map((p,i)=>wordPage(p,i===pages.length-1)).join('')}</w:body></w:document>`};
 return zip(Object.entries(files).map(([name,val])=>({name,bytes:encoder.encode(val)})));}
async function toEditableWord(s){const a=s.files[0],isPDF=!!a.doc,ids=isPDF?pageIndices(s,a):[null];if(ids.length>6)throw fail('اختار ٦ صفحات أو أقل في كل تحويل.');const api=globalThis.PDFRender;let job,ocr,c,p,u;const pages=[];let tables=0,skipped=0,low=0,ocrPages=0,emptyPages=0;
 try{let doc;if(isPDF){job=await renderTask(a,api);doc=await job.promise;}
  for(const [i,id] of ids.entries()){let w,h;try{outMessage('بنجهّز الصفحة '+fmt(i+1)+' من '+fmt(ids.length)+' لملف Word…');let raw,v;
    if(doc){p=await doc.getPage(id+1);v=p.getViewport({scale:1});w=v.width;h=v.height;if(!Number.isFinite(w*h)||w<100||h<100||w>1300||h>1300)throw fail('مقاس الصفحة مش من المقاسات المدعومة في تحويل Word.');const ratio=Math.min(2.85,3500/Math.max(w,h),Math.sqrt(7e6/(w*h))),vp=p.getViewport({scale:ratio});c=scanCanvas(Math.max(1,Math.ceil(vp.width)),Math.max(1,Math.ceil(vp.height)));await p.render({canvas:c,canvasContext:c.getContext('2d',{alpha:false,willReadFrequently:true}),viewport:vp,annotationMode:api.AnnotationMode.DISABLE,background:'#fff'}).promise;raw=await p.getTextContent();}
    else{u=URL.createObjectURL(a.file);const photo=await loadImg(u);const scale=Math.min(3500,Math.floor(Math.max(a.w,a.h)*Math.sqrt(7e6/(a.w*a.h))));c=canvas(photo,scale);const [maxW,maxH]=c.width>c.height?[841.89,595.28]:[595.28,841.89];const fit=Math.min(maxW/c.width,maxH/c.height);w=c.width*fit;h=c.height*fit;if(w<100||h<100)throw fail('أبعاد الصورة ضيقة أو طويلة جدًا لإعادة بناء صفحة Word.');}
    const g=wordGrid(c,w,h);let res;if(raw?.items?.some(x=>typeof x.str==='string'&&/[\p{L}\p{N}]/u.test(x.str))){res=wordNative(raw,p,v);}else{if(!ocr)ocr=await ocrForWord(s.ocrLang);stripGridRaster(c,g,w,h);const bytes=new Uint8Array(await (await canvasBlob(c,'image/png')).arrayBuffer());const {data}=await ocr.safe(ocr.worker.recognize(bytes,{}, {text:true,tsv:true}));res=wordOCR(data.tsv,w,h,c);await wordRetryCells(c,g,w,h,res,ocr);ocrPages++;}
    const entries=res.entries;if(entries.length>2000)throw fail('في صفحة فيها نص كتير جدًا على التحويل الحالي. جرّب صفحة أبسط.');if(!entries.length)emptyPages++;
    for(const e of entries)e.ink=sourceInk(c,w,h,e);const cellGroups=g?entries.filter(e=>e.x+e.w/2>g.x[0]&&e.x+e.w/2<g.x.at(-1)&&e.y+e.h/2>g.y[0]&&e.y+e.h/2<g.y.at(-1)):[];
    const grid=cellGroups.length>=2?g:null;if(grid)tables++;skipped+=res.skipped;low+=res.low;pages.push({w,h,entries,g:grid});
   }finally{if(c){c.width=c.height=1;c=null;}if(p){p.cleanup();p=null;}if(u){URL.revokeObjectURL(u);u=null;}}
  }if(pages.every(p=>!p.entries.length))throw fail('ما قدرناش نطلع نص قابل للتعديل. جرّب صورة أوضح ومستقيمة أو اختار لغة النص المناسبة.');
  return {data:writeDocx(pages),n:pages.length,tables,ocrPages,low,skipped,emptyPages};
 }finally{if(ocr)ocr.close();if(job)await job.destroy();}}

async function download(bytes,name,type='application/pdf'){
 const blob=bytes instanceof Blob?bytes:new Blob([bytes],{type});
 if(window.CopyCodeAndroid&&window.copyCodeSaveToAndroid){outMessage('اختار مكان الحفظ على جهازك…');await window.copyCodeSaveToAndroid(blob,name,type);return;}
 const u=URL.createObjectURL(blob), a=el('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),45000);
}
function size(n){return n>=MiB?fmt((n/MiB).toFixed(2))+' ميجابايت':fmt((n/1024).toFixed(2))+' كيلوبايت';}
ui.save.addEventListener('click',async()=>{if(busy||ui.save.disabled)return;const s=st(),name=cleanName(s.name);busy=true;render();outMessage('بجهّز النتيجة…');
 try{let bytes=null,pages=0;
 if(current==='merge'){const d=await fresh();for(const f of s.files){for(const p of await d.copyPages(f.doc,f.doc.getPageIndices()))d.addPage(p);}pages=d.getPageCount();bytes=await d.save(SAVE);}
 else if(current==='split'){const r=s.files[0],groups=genericRange(s.range,r.pages);pages=groups.flat().length;
  if(s.splitMode==='separate'){const outputs=[];for(const [i,part] of groups.entries()){const d=await copy(r.doc,part);outputs.push({name:`Part-${String(i+1).padStart(2,'0')}.pdf`,bytes:await d.save(SAVE)});}await download(zip(outputs),name+'.zip','application/zip');outMessage('اتجهّز ZIP فيه '+fmt(outputs.length)+' ملف PDF ('+fmt(pages)+' صفحة).');return;}
  const d=await copy(r.doc,groups.flat());bytes=await d.save(SAVE);}
 else if(isPages()){const d=await copy(s.files[0].doc,s.rows.map(r=>r.src));d.getPages().forEach((p,i)=>p.setRotation(degrees(s.rows[i].angle)));bytes=await d.save(SAVE);pages=s.rows.length;}
 else if(current==='images'){bytes=await convert(s);pages=s.files.length;}
 else if(['mix','blanks','paper','nup','meta'].includes(current)){const result=current==='mix'?await alternate(s):current==='blanks'?await addBlanks(s):current==='meta'?await docInfo(s):await layoutPages(s,current==='nup');bytes=result.data;pages=result.n;}
 else if(current==='batches'){const batch=await batches(s);await download(zip(batch),name+'.zip','application/zip');outMessage('اتجهّز ZIP فيه '+fmt(batch.length)+' دفعة.');return;}
 else if(current==='booklet'){const b=await makeBooklet(s);await download(b.data,name+'.pdf');outMessage('جاهز للطباعة: '+fmt(b.n)+' وجه ('+fmt(b.n/2)+' ورقة)، '+fmt(b.blank)+' مكان فاضي لاستكمال الطي.');return;}
 else if(current==='note'){const out=await pageNote(s);bytes=out.data;pages=out.n;}
 else if(current==='compare'){const q=await comparePDFs(s);await download(q.report,name+'.html','text/html;charset=utf-8');outMessage('تمت مقارنة '+fmt(q.n)+' صفحة. افتح تقرير HTML من مكان الحفظ في المتصفح.');return;}
 else if(current==='pdfword'||current==='imageword'){const q=await toEditableWord(s);await download(q.data,name+'.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document');const warnings=[];if(q.low)warnings.push('كلمات OCR غير مؤكدة: '+fmt(q.low));if(q.skipped)warnings.push('أجزاء خارج التخطيط المدعوم: '+fmt(q.skipped));if(q.emptyPages)warnings.push('صفحات بلا نص: '+fmt(q.emptyPages));outMessage('DOCX قابل للتعديل: '+fmt(q.n)+' صفحة مصدر، '+fmt(q.tables)+' جدول، و'+fmt(q.ocrPages)+' صفحة OCR.'+(warnings.length?' '+warnings.join(' · ')+'.':'')+' راجع الشكل والأرقام.');return;}
 else if(current==='searchable'){const q=await recognize(s,true);await download(q.data,name+'.pdf');outMessage('اتضاف نص للبحث في '+fmt(q.found)+' من '+fmt(q.n)+' صفحة مختارة'+(q.skipped?'، '+fmt(q.skipped)+' فيها نص موجود أصلًا':'')+'. جرّب Ctrl+F وراجع النص.');return;}
 else if(current==='scan'){const q=await cleanScan(s);await download(q.bytes,name+'.pdf');outMessage('اتنضّفت '+fmt(q.n)+' صفحة مصوّرة؛ اتعدّل الميل في '+fmt(q.adjusted)+'. راجع النتيجة قبل الاستخدام.');return;}
 else if(current==='ocr'){const result=await recognize(s);await download(result.data,name+'.txt','text/plain;charset=utf-8');outMessage('OCR خلص: اتقرأ نص من '+fmt(result.found)+' من '+fmt(result.n)+'. راجع النص قبل استخدامه.');return;}
 else if(current==='text'){const result=await textFrom(s);await download(result.data,name+'.txt','text/plain;charset=utf-8');outMessage('اتحفظ النص من '+fmt(result.found)+' من '+fmt(result.n)+' صفحة.');return;}
 else if(current==='watermark'||current==='number'){bytes=await stamp(s,current);pages=s.files[0].pages;}
 else if(current==='crop'){bytes=await crop(s);pages=s.files[0].pages;}
 else if(current==='render'){const images=await renderImages(s);await download(zip(images),name+'.zip','application/zip');outMessage('اتجهّز ZIP فيه '+fmt(images.length)+' صورة.');return;}
 else if(current==='compress'){const r=s.files[0], result=await shrink(r,s.compression);if(result.data.length>=r.file.size){outMessage('الحجم ماقلّش بالإعداد ده. ما نزلناش نسخة أكبر؛ الملف الأصلي زي ما هو.');return;}
  await download(result.data,name+'.pdf');outMessage('قبل: '+size(r.file.size)+' · بعد: '+size(result.data.length)+(s.compression==='jpeg'?' · صور اتضغطت: '+fmt(result.changed):'')+'.');return;}
 if(!bytes||!pages)throw fail('مفيش صفحات للحفظ.');await download(bytes,name+'.pdf');outMessage('النتيجة جاهزة: '+fmt(pages)+' صفحة. '+(window.CopyCodeAndroid?'اتحفظت في المكان اللي اخترته.':'شوف التنزيلات لو المتصفح ما سألش عن مكان الحفظ.'));
 }catch(e){outMessage(typeof e.message==='string'&&/[\u0600-\u06ff]/.test(e.message)?e.message:'ماقدرناش نجهّز النتيجة للملف ده. الملف الأصلي زي ما هو.',true);}finally{busy=false;render();}});

 /* ---------- معاينة الصور (lightbox) ---------- */
 const photoURLs=new Map();
 function photoURL(r){let u=photoURLs.get(r.key);if(!u){u=URL.createObjectURL(r.file);photoURLs.set(r.key,u);}return u;}
 function dropPhotoURLs(){const live=new Set(Object.values(states).flatMap(x=>x.files.map(f=>f.key)));for(const [k,u] of photoURLs){if(!live.has(k)){URL.revokeObjectURL(u);photoURLs.delete(k);}}}
 let lbRows=[],lbIndex=0;
 function paintLightbox(){const r=lbRows[lbIndex];if(!r)return;const im=$('lb-img');im.src=photoURL(r);im.alt=r.file.name;$('lb-name').textContent=r.file.name;$('lb-count').textContent=fmt(lbIndex+1)+' من '+fmt(lbRows.length);$('lb-pos').textContent=(r.w&&r.h?fmt(r.w)+'×'+fmt(r.h)+' · ':'')+fmt(Math.round(r.file.size/MiB*10)/10)+' ميجابايت';$('lb-prev').disabled=lbIndex<=0;$('lb-next').disabled=lbIndex>=lbRows.length-1;}
 function openLightbox(key){const rows=entries().filter(r=>r.file&&!r.doc);const i=rows.findIndex(r=>r.key===key);if(i<0)return;lbRows=rows;lbIndex=i;paintLightbox();$('lightbox').hidden=false;document.documentElement.classList.add('lb-open');$('lb-close').focus();}
 function closeLightbox(){const lb=$('lightbox');if(!lb||lb.hidden)return;lb.hidden=true;document.documentElement.classList.remove('lb-open');$('lb-img').removeAttribute('src');(ui.list.querySelector('button[data-action="preview"]:not(:disabled)')||$('pick')).focus();}
 function stepLightbox(d){const n=lbIndex+d;if(n<0||n>=lbRows.length)return;lbIndex=n;paintLightbox();}
 (()=>{const lb=$('lightbox');if(!lb)return;
  lb.addEventListener('click',e=>{if(e.target===lb)closeLightbox();});
  $('lb-close').addEventListener('click',closeLightbox);
  $('lb-prev').addEventListener('click',()=>stepLightbox(-1));
  $('lb-next').addEventListener('click',()=>stepLightbox(1));
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape'){e.preventDefault();closeLightbox();}else if(e.key==='ArrowLeft'){e.preventDefault();stepLightbox(1);}else if(e.key==='ArrowRight'){e.preventDefault();stepLightbox(-1);}});
 })();

 /* ---------- فتح أداة مباشرة من اللينك (?tool=) ---------- */
 const TOOL_SLUGS={merge:'merge',split:'split',organize:'organize',rotate:'rotate','images-to-pdf':'images',images:'images',img2pdf:'images','image-to-pdf':'images',compress:'compress',watermark:'watermark','page-numbers':'number',crop:'crop','pdf-to-images':'render',render:'render',mix:'mix','blank-pages':'blanks','paper-size':'paper',paper:'paper','pages-per-sheet':'nup',nup:'nup','extract-text':'text',text:'text',metadata:'meta',meta:'meta',ocr:'ocr',booklet:'booklet','split-batches':'batches',batches:'batches',notes:'note',note:'note',scan:'scan','searchable-pdf':'searchable',searchable:'searchable',compare:'compare','pdf-to-word':'pdfword',pdfword:'pdfword','image-to-word':'imageword',imageword:'imageword'};
 (function openToolFromUrl(){
  const q=new URLSearchParams(location.search);const raw=(q.get('tool')||'').trim().toLowerCase();
  if(!raw)return;
  const slug=raw.replace(/[\s_]+/g,'-');
  const key=TOOL_SLUGS[slug]||TOOL_SLUGS[raw]||(tools[slug]?slug:'');
  if(!key||!tools[key])return;
  const btn=ui.tools.querySelector('button[data-tool="'+key+'"]');if(!btn)return;
  current=key;$('filename').value=st().name;settings();render();
  document.body.classList.add('single-tool');
  const nav=$('tool-nav');if(nav){nav.hidden=false;$('tool-nav-name').textContent=tools[key].name;}
  document.title=tools[key].name+' — CopyCode PDF';
  window.scrollTo(0,0);
 })();
 settings();render();if(!lib)inputMessage('فك الضغط عن المجلد كله وافتح PDF-Toolbox.html من جواه، مش من نافذة معاينة الـZIP.',true);
})();
