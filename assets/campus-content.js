(() => {
  const root=document.querySelector('[data-campus]');
  if(!root)return;
  const campus=root.dataset.campus;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const date=v=>v?new Date(v+'T00:00:00').toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'Date to be announced';
  const card=(title,meta,body,extra='')=>'<article class="live-card"><div class="live-meta">'+esc(meta)+'</div><h3>'+esc(title)+'</h3><p>'+esc(body||'')+'</p>'+extra+'</article>';
  const empty=label=>'<div class="live-empty">'+label+'</div>';
  const matches=row=>!row.campus||row.campus===campus||((campus==='FSM-FMI')&&row.campus==='FMI');
  async function load(){
    const db=window.studentLifeSupabase;
    if(!db){['campus-activities','campus-stories','campus-photos'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=empty('The Student Life content service is unavailable. Please reload this page.')});return}
    const [activityResult,noticeResult,articleResult,photoResult]=await Promise.all([
      db.from('public_student_activities').select('id,title,organization,activity_date,start_time,end_time,location,status,outcomes,campus,created_at').order('activity_date',{ascending:false}).limit(60),
      db.from('student_life_announcements').select('title,body,category,publish_at,expires_at,campus').eq('is_published',true).lte('publish_at',new Date().toISOString()).or('expires_at.is.null,expires_at.gt.'+new Date().toISOString()).order('publish_at',{ascending:false}).limit(60),
      db.from('student_life_articles').select('title,excerpt,body,category,campus,publish_at').eq('is_published',true).lte('publish_at',new Date().toISOString()).order('publish_at',{ascending:false}).limit(60),
      db.from('student_life_photos').select('title,caption,category,image_url,display_order,campus').eq('is_published',true).order('display_order').limit(100)
    ]);
    const errors=[activityResult.error,noticeResult.error,articleResult.error,photoResult.error].filter(Boolean);
    if(errors.length)console.error('Campus content query error:',errors);
    const activities=(activityResult.data||[]).filter(matches);
    const notices=(noticeResult.data||[]).filter(matches);
    const articles=(articleResult.data||[]).filter(matches);
    const photos=(photoResult.data||[]).filter(matches);
    const a=document.getElementById('campus-activities');
    if(a)a.innerHTML=activities.length?activities.map(x=>card(x.title,[date(x.activity_date),x.location,x.status].filter(Boolean).join(' · '),[x.organization,x.outcomes].filter(Boolean).join(' — '))).join(''):empty('No approved campus activities have been published yet.');
    const s=document.getElementById('campus-stories');
    if(s){const all=[...notices.map(x=>({...x,_kind:'Announcement'})),...articles.map(x=>({...x,_kind:'Article'}))].sort((x,y)=>new Date(y.publish_at)-new Date(x.publish_at));s.innerHTML=all.length?all.map(x=>card(x.title,x._kind+' · '+(x.category||'Student Life')+' · '+new Date(x.publish_at).toLocaleDateString(),x.excerpt||x.body)).join(''):empty('No campus articles or announcements have been published yet.')}
    const p=document.getElementById('campus-photos');
    if(p)p.innerHTML=photos.length?photos.map(x=>'<article class="live-photo"><img src="'+esc(x.image_url)+'" alt="'+esc(x.title)+'" loading="lazy"><div><b>'+esc(x.title)+'</b><span>'+esc(x.caption||x.category||'Student Life')+'</span></div></article>').join(''):empty('No campus photos have been published yet.');
  }
  load().catch(error=>{console.error(error);['campus-activities','campus-stories','campus-photos'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=empty('Campus content could not be loaded. Please try again later.')})});
})();