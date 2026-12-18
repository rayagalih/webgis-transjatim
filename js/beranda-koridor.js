// Tambahkan hanya pada index.html dengan atribut defer.
(()=>{
function init(){
 const header=document.querySelector('.topbar'),hero=document.querySelector('.hero');
 if(!header||!hero||document.querySelector('.k1-nav'))return;
 const nav=document.createElement('nav');
 nav.className='k1-nav';
 nav.setAttribute('aria-label','Navigasi utama');
 hero.id ||= 'awal';
 for(const [id,label] of [[hero.id,'Beranda'],['kajian','Kajian'],['halte','Halte'],['dokumentasi','Dokumentasi'],['tentang','Tim']]){
  if(!document.getElementById(id))continue;
  const a=document.createElement('a');a.href='#'+id;a.textContent=label;nav.append(a);
 }
 header.querySelector('.header-left')?.after(nav);
 const style=document.createElement('style');
 style.textContent=`
body.k1{--ink:#08294d;--blue:#075fc6;--sea:#008678;--pad:max(5vw,calc((100vw - 1280px)/2));background:white;color:var(--ink);display:block}
.k1 #mainWrapper{margin:0!important;width:100%!important;max-width:none}
.k1 .main-content{padding:0!important;overflow:visible}
.k1 .main-content>section{scroll-margin-top:90px}
.k1 .topbar{position:sticky;top:0;left:0;width:100%;height:78px;background:white;padding:0 var(--pad);gap:20px;z-index:100;box-shadow:0 2px 14px #153b6910}
.k1 .header-institution{position:static;transform:none;margin-left:auto;display:flex;gap:12px}
.k1 .institution-logo{height:34px;width:auto}
.k1 .header-title h2{font-size:21px;color:var(--ink);letter-spacing:-.8px}
.k1 .header-title p{font-size:10px;color:var(--sea);font-weight:700;letter-spacing:1px;text-transform:uppercase}
.k1 .header-left{flex-shrink:0}
.k1-nav{display:flex;align-items:center;gap:clamp(15px,2.4vw,42px);margin-left:auto}
.k1-nav a{color:var(--ink);font-size:14px;font-weight:600;text-decoration:none;padding:12px 0}
.k1-nav a:hover,.k1-nav a:focus-visible{color:var(--blue);box-shadow:inset 0 -2px var(--blue)}
@media(min-width:1051px){
.k1 #sidebar,.k1 #toggleSidebar,.k1 .header-divider,.k1 #sidebarOverlay{display:none!important}
.k1 .header-left:before{content:"K1";display:grid;place-items:center;background:linear-gradient(135deg,#064aab,#00a693);color:white;width:42px;height:42px;font-weight:800;letter-spacing:-1px;border-radius:12px 3px;margin-right:4px}
}
.k1 .main-content .hero{isolation:isolate;display:flex;align-items:center;min-height:clamp(520px,42vw,690px);margin:0;border-radius:0;background:linear-gradient(90deg,#f6fbff 0%,#f6fbff 30%,#f6fbffeb 40%,#f6fbff00 68%),url("assets/background/transjatim.jpg") right center/74% 100% no-repeat,#e0f2fa;background-size:cover,cover,auto;background-position:center,65% center,center}
.k1 .hero:before,.k1 .hero:after,.k1 .hero-badge{display:none}
.k1 .hero .hero-content{box-sizing:content-box;max-width: min(43vw,560px);padding:70px var(--pad) 120px;text-align:left;color:var(--ink)}
.k1 .hero .hero-subtitle,.k1 .section-heading .section-label{color:#007768;font-weight:800;font-size:12px;letter-spacing:2px;margin-bottom:16px}
.k1 .hero h1,.k1 .hero h2{font-weight:800;font-size:clamp(46px,5.4vw,88px);line-height:1.04;letter-spacing:-.055em;color:var(--ink);margin:0;text-shadow:none}
.k1 .hero h2,.k1 .section-heading h2 span{background:linear-gradient(105deg,#005ec5,#008b77);background-clip:text;color:transparent}
.k1 .hero .hero-route{font-size:clamp(16px,1.45vw,23px);font-weight:700;margin:22px 0 12px;color:var(--ink)}
.k1 .hero .hero-description{font-size:15px;line-height:1.75;color:#334f69;max-width:460px;margin:0}
.k1 .hero .hero-buttons{margin-top:26px;display:flex;flex-wrap:wrap;gap:12px;justify-content:flex-start}
.k1 .topbar .btn-map,.k1 .hero .btn-primary,.k1 .hero .btn-secondary{background:var(--blue);border:1px solid var(--blue);color:white;border-radius:8px;padding:13px 20px;font-size:14px;box-shadow:none}
.k1 .hero .btn-secondary{background:#ffffffdc;color:#174672;border-color:#8ba8c2}
.k1 .hero-buttons a:hover,.k1 .btn-map:hover{background:#06356a;color:white}
.k1 .main-content .stats-container{display:grid;grid-template-columns:repeat(4,1fr);width:auto;max-width:none;position:relative;z-index:3;margin:-55px var(--pad) 0;padding:26px 0;gap:0;background:white;box-shadow:0 16px 44px #11437317;border:1px solid #e6eef5;border-radius:14px}
.k1 .stats-container .stat-card{padding:6px 2vw;border:0;border-right:1px solid #dae7f0;border-radius:0;box-shadow:none;display:flex;align-items:center;gap:14px;min-width:0}
.k1 .stat-card:last-child{border:0}
.k1 .stat-icon{background:#ebf5ff;color:var(--blue);border-radius:12px}
.k1 .stat-card:nth-child(even) .stat-icon{background:#e1f9ef;color:var(--sea)}
.k1 .main-content :is(.kajian-section,.team-section,.tj-gallery){margin:0;padding:80px var(--pad);background:white}
.k1 .main-content .kajian-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.k1 .kajian-grid .kajian-card{border-radius:12px;border:1px solid #dfebf4;box-shadow:0 4px 16px #12365a09}
.k1 .kajian-grid .kajian-card:hover{box-shadow:0 14px 30px #12365a1a}
.k1 .kajian-card .kajian-image{height:clamp(155px,14vw,224px)}
.k1 .kajian-card .kajian-link,.k1 .kajian-card .kajian-icon{color:var(--blue)}
.k1 .kajian-card:hover .kajian-icon{background:var(--blue);color:white}
.k1 .main-content .halte-section,.k1 .site-footer{margin:0;padding:64px var(--pad);border-radius:0;background:linear-gradient(115deg,#031f43,#074887);color:white}
.k1 .halte-heading span{color:#aafa77}
.k1 .halte-section .halte-button{background:#b3fa70;color:#092c47;border-radius:8px}
.k1 .main-content .team-section{background:#f3f8fc}
@media(max-width:1050px){
.k1-nav{display:none}
.k1 .header-right{margin-left:auto}
.k1 .main-content .kajian-grid,.k1 .main-content .stats-container{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:20px}
.k1 .hero .hero-content{max-width:52vw}
.k1 .main-content .hero{background-image:linear-gradient(90deg,#f6fbff 5%,#f6fbffeb 47%,transparent 90%),url("assets/background/transjatim.jpg")}
}
@media(max-width:700px){
.k1 .topbar{height:68px;gap:6px;padding:0 4vw}
.k1 .header-institution,.k1 .header-divider{display:none}
.k1 .header-left{gap:6px}
.k1 .topbar .btn-map{padding:10px;font-size:12px}
.k1 .header-title h2{font-size:17px}
.k1 .main-content .hero{display:block;min-height:0;background:linear-gradient(#f6fbff 0%,transparent 38%) bottom/100% 240px no-repeat,url("assets/background/transjatim.jpg") center bottom/cover no-repeat}
.k1 .hero .hero-content{width:auto;max-width:none;padding:36px 5vw 12px;margin:0 0 240px;background:#f6fbff}
.k1 .main-content .hero{display:flow-root;background-size:100% 240px,max(100%, 430px) 240px;background-color:#f6fbff}
.k1 .hero h1,.k1 .hero h2{font-size:clamp(36px,10vw,55px)}
.k1 .hero .hero-buttons a{font-size:12px;padding:11px;width:auto}
.k1 .main-content .stats-container{padding:14px 4px;margin-top:-32px;row-gap:8px}
.k1 .stats-container .stat-card{flex-direction:column;text-align:center;gap:5px;padding:8px 2px}
.k1 .stat-card:nth-child(even){border:0}
.k1 .stat-info h3{font-size:22px}
.k1 .main-content .kajian-grid{grid-template-columns:1fr}
.k1 .main-content :is(.kajian-section,.team-section,.tj-gallery,.halte-section){padding:44px 5vw}
}
`;
 document.head.append(style);
 document.body.classList.add('k1');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
