(()=>{const root=document.getElementById("profile"),id=new URLSearchParams(location.search).get("id"),key=window.SUPABASE_PUBLISHABLE_KEY;
 if(!id||!window.supabase||!key||key.startsWith("PASTE_")){root.textContent="Supabaseの接続設定が必要です。";return}
 const db=window.supabase.createClient(window.SUPABASE_URL,key),esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 (async()=>{let q=db.from("cast_profiles").select("display_name,bio,avatar_path,tags,social_url").eq("is_published",true);q=/^[0-9a-f-]{36}$/i.test(id)?q.eq("user_id",id):q.eq("slug",id);const {data,error}=await q.maybeSingle();if(error||!data){root.innerHTML="<h1>プロフィールが見つかりません</h1>";return}
 root.innerHTML=(data.avatar_path?'<img style="width:min(100%,360px);border-radius:8px" src="'+esc(data.avatar_path)+'">':'')+'<h1>'+esc(data.display_name)+'</h1><p>'+esc(data.bio)+'</p><p>'+(data.tags||[]).map(t=>'#'+esc(t)).join('　')+'</p>'+(data.social_url?'<a class="button" target="_blank" rel="noopener" href="'+esc(data.social_url)+'">SOCIAL ↗</a>':'');
 })();
})();