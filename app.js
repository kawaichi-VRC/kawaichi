(() => {
 const grid=document.getElementById("cast-grid"),count=document.getElementById("count"),empty=document.getElementById("empty");
 const key=window.SUPABASE_PUBLISHABLE_KEY;
 if(!window.supabase||!key||key.startsWith("PASTE_"))return;
 const db=window.supabase.createClient(window.SUPABASE_URL,key);
 const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 (async()=>{
  const {data,error}=await db.from("cast_profiles").select("user_id,display_name,slug,bio,avatar_path").eq("is_published",true).order("sort_order");
  if(error){console.error(error);return}
  if(!data?.length){grid.innerHTML="";empty.hidden=false;count.textContent="0 CAST MEMBERS";return}
  count.textContent=data.length+" CAST MEMBERS";empty.hidden=true;
  grid.innerHTML=data.map((c,i)=>{const image=c.avatar_path?'<img class="photo" src="'+esc(c.avatar_path)+'" alt="'+esc(c.display_name)+'">':'<div class="photo pink">NO IMAGE ♡</div>';
   return '<a class="card" href="profile.html?id='+encodeURIComponent(c.slug||c.user_id)+'"><div>'+image+'</div><small>CAST　/　NO.'+String(i+1).padStart(3,"0")+'</small><h3>'+esc(c.display_name)+'</h3><p>'+esc(c.bio)+'</p><b class="card-link">PROFILE ↗</b></a>'}).join("");
 })();
})();