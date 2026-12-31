// Row: Arabic|English|price|Arabic description|English description|search alias|add-on Arabic|add-on English|add-on price|add-on note Arabic|add-on note English (last 6 optional)
// Price: 50 = fixed, 80-150 = range, 250+ = starting from, 10n = per nail
const F={all:'كل الخدمات|All Services',wax:'الواكس والتشقير|Waxing & Bleaching',thread:'الخيط|Threading',nails:'المنيكير والبديكير|Manicure & Pedicure',face:'الفيشيال|Facial Treatments',hair:'خدمات المكياج والشعر|Makeup & Hair Services',henna:'الحناء|Henna',treat:'علاجات الشعر|Hair Treatments',massage:'المساج|Massage',bath:'الحمامات المغربية|Moroccan Baths',lash:'الرموش والحواجب|Eyelashes & Eyebrows'};
// [filter, title, note, rows, keywords, premium]
const C=[
['wax','الواكس|Waxing','متوفر لجميع انواع البشرة بما فيها البشرة الحساسة.|Available for all skin types, including sensitive skin.',`نصف اليد|Half Arm|50
اليد كاملة|Full Arm|100
نصف الساق|Half Leg|70
الساق كاملة|Full Leg|140
واكس الوجه|Face Waxing|80
واكس الظهر كامل|Full Back Waxing|100
واكس البطن كامل|Full Abdomen Waxing|100
واكس الابط|Underarm Waxing|50
واكس الجسم كامل|Full Body Waxing|400|لا يشمل الوجه|Face not included`,'شمع ازالة الشعر hair removal'],
['wax','التشقير|Bleaching','',`تشقير الحواجب|Eyebrow Bleaching|50
صبغ الحواجب|Eyebrow Tinting|50
تشقير الوجه والحواجب|Face & Eyebrow Bleaching|100
تشقير الجسم كامل (بدون الوجه)|Full Body Bleaching (excluding face)|400`],
['thread','الخيط|Threading','',`خيط الشنب|Upper Lip Threading|30
خيط الوجه كامل|Full Face Threading|80`],
['nails','البديكير والمنيكير|Manicure & Pedicure','خدمات المنيكير والبديكير للرجال متوفرة.|Men’s manicure and pedicure services are available.',`باكج منيكير وبديكير عادي|Regular Manicure & Pedicure Package|250
بديكير عادي (القدمين)|Regular Pedicure (both feet)|150
منيكير عادي (اليدين)|Regular Manicure (both hands)|100
طلاء اظافر عادي لليدين|Regular Nail Polish (hands)|20
طلاء اظافر عادي للقدمين|Regular Nail Polish (feet)|20
طلاء جليش لليدين|Gelish Nail Polish (hands)|100
طلاء جليش للقدمين|Gelish Nail Polish (feet)|100
فرنش منيكير (اليدين)|French Manicure (hands)|45
فرنش بديكير (القدمين)|French Pedicure (feet)|45
هارد جل وسوفت جل (لون سادة)|Hard Gel & Soft Gel (plain color)|300
هارد جل وسوفت جل (فرنش)|Hard Gel & Soft Gel (French)|350
تركيب اظافر عادي|Regular Nail Extensions|120
رسم على الاظافر Nail polish|Nail Art|15
رسم على الاظافر جلش (ظفر واحد)|Gelish Nail Art (single nail)|25n
رسم على الاظافر جلش (اليدين)|Gelish Nail Art (both hands)|150
علاج البارافين باللافندر (اليدين)|Lavender Paraffin Treatment (hands)|60
علاج البارافين باللافندر (القدمين)|Lavender Paraffin Treatment (feet)|80
علاج الكولاجين (اليدين والقدمين)|Collagen Treatment (hands and feet)|80`,'اظافر مناكير nails'],
['nails','الباقات الفاخرة|Special Luxury Manicure & Pedicure','دللي يديكِ وقدميكِ بأرقى الماركات العالمية.|Treat your hands and feet to world-class luxury brands.',
[['جو مالون','Jo Malone',400,250,150],['لوكسيتان',"L'Occitane",350,200,150],['ذا بودي شوب','The Body Shop',300,180,120],['شانيل','Chanel',400,250,150],['ديور','Dior',400,250,150]].map(([a,e,x,y,z])=>`منيكير وبديكير ${e}|${e} Manicure & Pedicure|${x}|||${a}\nبديكير ${e}|${e} Pedicure|${y}|||${a}\nمنيكير ${e}|${e} Manicure|${z}|||${a}`).join('\n')+`
بديكير Foot Logic|Foot Logic Pedicure|200|||فوتلوجيكس Footlogix
منيكير وبديكير للرجال|Men's Manicure & Pedicure|300|متوفر للرجال|Available for men`,'اظافر مناكير nails luxury',1],
['face','الفيشيال|Facial Treatments','',`فيشيال كامل – تنظيف عميق وازالة الرؤوس البيضاء والسوداء|Full Facial – Deep cleansing and removal of whiteheads and blackheads|500|||كاسمارا Casmera|ماسك Casmara الراقي|Luxury Casmara Mask|100|اضافة فاخرة تمنح بشرتكِ لمسة من الانتعاش والنضارة.|A luxurious add-on that leaves your skin feeling fresh and radiant.
ميني فيشيال سريع Express|Mini Express Facial|350
فيشيال الظهر|Back Facial|350`,'بشرة وجه skin'],
['hair','خدمات المكياج والشعر|Makeup & Hair Services','',`مكياج|Makeup|500
تسريحات الشعر|Hairstyles|250-350+
تركيب اكستنشن الشعر للتسريحة|Hair Extensions for Styling|100
تركيب اكستنشن الشعر كامل وللجوانب للتسريحة|Full & Side Hair Extensions for Styling|150+|حسب عدد الوصلات|Depending on the number of extension pieces
حشوة لتكثيف الشعر|Hair Padding / Volume Filling|50
قصات ستايل|Style Haircuts|80-150
قص شعر الاطفال|Children's Haircuts|40-100
تطريف الشعر|Hair Trimming|50
قص الغرة|Bangs Haircut|40
سشوار|Blow Dry|80-300+
صبغ جذور الشعر|Root Hair Coloring|250+
هايلايت|Highlights|250+
سحب لون الشعر|Hair Color Removal / Bleaching|350+
رنساج (تونر)|Hair Rinsage / Color Toner|150-350|وهو توحيد لون الشعر.|Used to unify and balance hair color.
حمام زيت|Oil Bath|150
خلطات علاجية Organic للشعر|Organic Therapeutic Hair Mixtures|150`,'قص صبغة haircut color مكياج makeup اكستنشن extensions'],
['henna','الحناء|Henna','',`حناء اليد|Hand Henna|100+
حناء علاجية للشعر|Therapeutic Hair Henna|150-350|حسب طول الشعر|Depending on hair length`,'حنه حنا henna',1],
['treat','علاجات الشعر|Hair Treatments','المورمو هو الاكثر طلباً لعلاجات الشعر.|Mormo is our most requested hair treatment.',`علاج القشرة|Dandruff Treatment|250-500|سعر الجلسة|Price per session
علاج فروة الراس الدهنية|Treatment for oily scalp|250-500|سعر الجلسة|Price per session
علاج تساقط الشعر|Treatment for hair loss|250-500|سعر الجلسة|Price per session
علاج الشعر التالف والمتقصف والضعيف جداً|Treatment for damaged, split and severely weakened hair|250-500|سعر الجلسة|Price per session
معالج شوارسكوف|Schwarzkopf Treatment|300|||شوارزكوف
معالج لوريال|L'Oréal Treatment|250
غسيل شعر عادي|Regular Hair Wash|100
غسيل شعر Special|Special Hair Wash|150
سكراب فروة الرأس للتنظيف العميق|Deep Cleansing Scalp Scrub|200
ديتوكس الشعر|Hair Detox|350|تنظيف عميق باستخدام شامبو مورمو، يخلّص شعركِ وفروة رأسكِ من تراكم الزيوت وبقايا المستحضرات، ليمنحكِ انتعاشاً وخفة تشعرين بها. دللي شعركِ واحجزي جلستكِ.|A deep cleanse with Mormo shampoo that clears oil and product build-up from your hair and scalp, leaving them feeling fresh and light. Treat your hair and book your session.
بروتين الشعر|Hair Protein Treatment|700+|المنتج المتوفر لدينا قوي جداً، خالي من اي روائح، ويوجد بروتين خاص للاطفال.|Our available protein treatment is fragrance-free. A special protein treatment for children is also available.`,'مورمو Mormo'],
['massage','انواع المساج|Massage','مدة المساج الاساسية: 60 دقيقة (مساج الفنتوزا: ساعة ونصف).\nلا يوجد مساج للجسم كامل مدته 30 دقيقة.|Standard massage duration: 60 minutes (Ventosa: 90 minutes).\nThere is no 30-minute full-body massage.',`مساج ريلاكس عادي|Regular Relax Massage|280
مساج الاحجار البركانية الساخنة|Hot Volcanic Stone Massage|330
مساج الاكواب المتحركة|Moving Cupping Massage|380|المدة: ساعة|Duration: 60 minutes
المساج الليمفاوي|Lymphatic Massage|330|يفضّل عمل عدة جلسات، حيث انه لا تظهر النتيجة من جلسة واحدة، فهو مساج علاجي بحت.|Multiple sessions are recommended by the spa, as results may not be apparent after just one session.
مساج التقشير|Exfoliating Massage|330
المساج التايلندي بالاعشاب الساخنة|Thai Hot Herbal Massage|400|هو مساج علاجي 100%.|A traditional therapeutic-style massage using warm herbal compresses.
مساج ازالة سوائل الجسم|Body Fluid Removal Massage|330
مساج الحامل|Pregnancy Massage|330
مساج تحفيز الولادة|Labor Stimulation Massage|330
مساج ما بعد الولادة|Postnatal Massage|330|تستطيع الوالدة ان تبدا بعمل مساج الولادة من بعد الولادة باسبوع. يشمل المساج الجسم كامل وليس فقط منطقة الرحم، لان المراة يكون جسمها منهكاً من اثر الولادة.|Postnatal massage service is offered from one week after delivery, according to the spa's provided service description. The treatment focuses on the body as a whole.
مساج اروما|Aroma Massage|330
المساج الرياضي|Sports Massage|330
مساج السيلوليت والتنحيف|Cellulite & Slimming Massage|330
مساج الفنتوزا العلاجي|Therapeutic Ventosa Massage|450|مساج الفنتوازا المعالج. مدة المساج ساعة ونصف. مساج علاجي بحت.|Therapeutic Ventosa Massage — 90 minutes.
مساج لاي جزء من الجسم|Any Individual Body Part Massage|180|المدة: 30 دقيقة|Duration: 30 minutes`,'تدليك'],
['bath','الحمامات المغربية|Moroccan Baths','',String.raw`الحمام المغربي الخاص|Special Moroccan Bath|350|يشمل 3 خلطات للجسم|Includes 3 body mixtures
حمام العروس|Bridal Bath|500|تنظيف عميق للبشرة\nماسكات للجسم والبشرة\nزيوت للتفتيح والترطيب والنضارة\n7 خلطات للجسم\n3 ماسكات للوجه\nماسك للشعر|Deep skin cleansing\nBody and skin masks\nBrightening, moisturizing and radiance oils\n7 body mixtures\n3 facial masks\n1 hair mask
الحمام الملكي|Royal Bath|700|10 خلطات للجسم\n3 ماسكات للوجه\nماسك للشعر\nمساج خفيف اثناء وضع الخلطات\nلوشن للجسم كامل بعد الحمام\nسشوار للشعر بعد الحمام|10 body mixtures\n3 facial masks\n1 hair mask\nLight massage during the application of mixtures\nFull-body lotion after the bath\nHair blow-dry after the bath
الليفة المغربية الاصلية|Original Moroccan Loofah|50|متوفرة لدينا الليفة المغربية الاصلية التي تدوم لديك لعدة سنوات.|Authentic Moroccan exfoliating loofah, designed for long-lasting use.
الدلكة السودانية|Sudanese Dalkah|500|حمام متكامل من خمس خطوات:\n1- الصابون\n2- السكراب\n3- الدلكة\n4- الماسك\n5- اللوشن|Full bath experience in five steps:\n1- Soap\n2- Scrub\n3- Dalkah\n4- Mask\n5- Lotion`,'حمام مغربي hammam دلكة dalkah'],
['lash','الرموش والحواجب|Eyelashes & Eyebrows','',`رفع الرموش Eyelash Lifting|Eyelash Lifting|350
رفع الحواجب Eyebrow Lifting|Eyebrow Lifting|350
تركيب رموش اسبوعي|Weekly Eyelash Extensions|150
تركيب رموش شهري|Monthly Eyelash Extensions|300-350`]];
const T={home:'الرئيسية|Home',services:'خدماتنا|Services',about:'من نحن|About Us',contact:'تواصلي معنا|Contact',h1:'لانكِ تستحقين عناية استثنائية|Because You Deserve Exceptional Care',intro:'امنحي نفسكِ وقتاً للجمال والاسترخاء في عالم اروما، حيث التفاصيل الراقية والعناية التي تليق بكِ. موعدكِ القادم يبدا من هنا.|Give yourself time for beauty and relaxation at Aroma, where elegant details and care made for you come together. Your next appointment starts here.',explore:'استكشفي خدماتنا|Explore Our Services',book:'احجزي موعدكِ الان|Book Your Appointment Now',menu:'قائمة الخدمات والاسعار|Services & Price List',empty:'لم نجد خدمة مطابقة. جرّبي كلمة اخرى او اختاري «كل الخدمات».|No matching service. Try another word or choose “All Services”.',
tax:'لطفاً وليس امراً: الاسعار ثابتة منعاً للاحراج.\n• الاسعار لا تشمل ضريبة القيمة المضافة ولا التوصيل.\n• يرجى اضافة 5% للضريبة.\n• يعتمد سعر التوصيل على حسب المنطقة.|Kindly note: All prices are fixed to avoid any inconvenience.\n• Prices exclude VAT and delivery charges.\n• An additional 5% VAT applies.\n• The delivery fee depends on your area.',
aboutH:'تجربة اروما|The Aroma Experience',aboutP:'في اروما نهيئ لكِ اجواءً تنسيكِ تعب يومكِ: شموع، وروائح عطرة، وموسيقى ناعمة، واضاءة هادئة.\nنحرص على خدمتكِ باعلى معايير الجودة وبارقى المنتجات العالمية التي تناسبكِ.\nنضمن لكِ جودة العمل باذن الله، ويسعدنا استقبالكِ.|At Aroma, candles, beautiful fragrances, soft music and gentle lighting help you leave the day behind.\nWe serve you to the highest standards of quality, using carefully selected international products.\nWe look forward to welcoming you.',
insta:'تابعينا على انستغرام لتكوني اول من يعرف عن جديد خدماتنا وعروضنا.|Follow us on Instagram to be the first to hear about our new services and offers.'};
const V='🕯 الشموع|🕯 Candles,❀ الروائح العطرة|❀ Fragrances,♫ الموسيقى الهادئة|♫ Soft music,☾ اجواء الاسترخاء|☾ Relaxing atmosphere,✦ منتجات راقية|✦ Premium products,♡ عناية احترافية|♡ Professional care'.split(',');
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
let L=0,cat='all';
const t=s=>s.split('|')[L];
const norm=s=>s.toLowerCase().replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640'’]/g,'').replace(/[\u0622\u0623\u0625\u0671]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/[\u0649\u0626]/g,'\u064A').replace(/\u0624/g,'\u0648').replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-0x660);
const wa=m=>'https://wa.me/971544450244'+(m?'?text='+encodeURIComponent(m):'');
const money=(p,k=1)=>{const from=p.includes('+');let s=p.replace(/[+n]/g,'').split('-').map(n=>+(n*k).toFixed(2)).join(L?'–':' الى ');return(from?(L?'From ':'يبدا من '):'')+s+(L?' AED':' درهم')+(p.includes('n')?(L?' per nail':' للظفر'):'')};
function item(row){const[a,e,p,da,de,,xa,xe,xp,xda,xde]=row.split('|'),n=L?e:a,d=(L?de:da)||'',x=L?xe:xa;
const add=xp?`<div class="addon" style="margin:8px 0;padding:8px 12px;border-radius:10px;border-inline-start:3px solid currentColor;background:rgba(128,128,128,.12)"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>＋ ${x}</b><span>${money(xp)}</span></div><small>${L?xde:xda}</small></div>`:'';
const addVat=xp?`<br>${L?'Total with':'الاجمالي مع'} ${x}: ${money(String(+p+ +xp),1.05)}`:'';
return`<article class="item"><div class="top"><span>${n}</span><span class="price">${money(p)}</span></div><div class="desc">${d.replace(/\\n/g,'\n')}</div>${add}<div class="acts"><button class="calc" aria-expanded="false">${L?'With VAT':'مع الضريبة'}</button></div><div class="vat" hidden>${L?'Price':'السعر'}: ${money(p)}<br>${L?'VAT (5%)':'الضريبة (5%)'}: ${money(p,.05)}<br><b>${L?'Total':'الاجمالي'}: ${money(p,1.05)}</b>${addVat}</div></article>`}
function list(){const qEl=$('#q'),listEl=$('#list'),emptyEl=$('#empty'),clearEl=$('#clear');
if(!listEl)return;
const words=qEl?norm(qEl.value).split(/\s+/).filter(Boolean).map(w=>w.replace(/^ال(?=..)/,'')):[];
const html=C.map(([f,title,note,rows,keys='',lux])=>{if(cat!='all'&&cat!=f)return'';
const found=rows.split('\n').filter(r=>{const h=norm([r,title,F[f],keys].join(' '));return words.every(w=>h.includes(w))});
return found.length?`<div class="cat${lux?' lux':''}"><h3>${t(title)}</h3>${note?`<p class="note" style="white-space:pre-line">${t(note)}</p>`:''}<div class="items">${found.map(item).join('')}</div></div>`:''}).join('');
listEl.innerHTML=html;
if(emptyEl)emptyEl.hidden=!!html;
if(clearEl)clearEl.hidden=!(qEl&&qEl.value)}
function render(){const d=document.documentElement;d.lang=L?'en':'ar';d.dir=L?'ltr':'rtl';
$$('[data-t]').forEach(x=>{if(T[x.dataset.t]){x.textContent=t(T[x.dataset.t]);if(x.dataset.t=='tax')x.style.whiteSpace='pre-line'}});
if($('#lang'))$('#lang').textContent=L?'AR':'EN';
if($('#q')){$('#q').placeholder=L?'Search for a service':'ابحثي عن خدمة';$('#q').setAttribute('aria-label',$('#q').placeholder)}
if($('#clear'))$('#clear').textContent=L?'Clear':'مسح';
if($('#filters'))$('#filters').innerHTML=Object.keys(F).map(k=>`<button data-f="${k}" class="${k==cat?'on':''}" aria-pressed="${k==cat}">${t(F[k])}</button>`).join('');
if($('#values'))$('#values').innerHTML=V.map(v=>`<li>${t(v)}</li>`).join('');
$$('.wa').forEach(a=>{a.href=wa(L?'Hello Aroma Spa, I would like to book an appointment.':'مرحباً اروما سبا، ارغب بحجز موعد.');a.target='_blank';a.rel='noopener'});list()}
if($('#lang'))$('#lang').onclick=()=>{L=1-L;render();document.body.classList.remove('fade');void document.body.offsetWidth;if($('main'))$('main').classList.add('fade')};
if($('#q'))$('#q').oninput=list;
if($('#clear'))$('#clear').onclick=()=>{$('#q').value='';list();$('#q').focus()};
if($('#filters'))$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.f;$$('#filters button').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});list()};
if($('#list'))$('#list').onclick=e=>{const b=e.target.closest('.calc');if(!b)return;const v=b.closest('.item').querySelector('.vat');v.hidden=!v.hidden;b.setAttribute('aria-expanded',!v.hidden)};
render();
if('IntersectionObserver'in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');o.unobserve(e.target)}}),{threshold:0.01});$$('.reveal').forEach(x=>{o.observe(x);const r=x.getBoundingClientRect();if(r.top<window.innerHeight)x.classList.add('seen')})}else $$('.reveal').forEach(x=>x.classList.add('seen'));