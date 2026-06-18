/* ═══════════════════════════════════════════════════════════
   Main App — SPA 博客主程序
   ═══════════════════════════════════════════════════════════ */

/* ─── SVG Icons ─────────────────────────────────────── */
function getIcon(n){
  var icons={
    github:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    qq:'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 14.16c-.38.44-.88.76-1.42.92l.7 1.18-1.08-.54-.46.84-.68-1.28c-.55.1-1.12.1-1.68 0l-.68 1.28-.46-.84-1.08.54.7-1.18c-.54-.16-1.04-.48-1.42-.92-1.2-1.38-1.36-3.36-.52-4.76.84-1.4 2.52-1.98 4.08-1.68v-.02c.28-.06.56-.06.84 0v.02c1.56-.3 3.24.28 4.08 1.68.84 1.4.68 3.38-.52 4.76z"/></svg>',
    email:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
  };
  return icons[n]||"";
}

/* ═══════════════════════════════════════════════════════════
   Post Manager (localStorage)
   ═══════════════════════════════════════════════════════════ */
var Posts = {
  getAll:function(){
    try{return JSON.parse(localStorage.getItem("czh_posts"))||SAMPLE_POSTS}
    catch(e){return SAMPLE_POSTS}
  },
  save:function(posts){
    localStorage.setItem("czh_posts",JSON.stringify(posts))
  },
  add:function(post){
    var posts=this.getAll();
    post.id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    post.createdAt=new Date().toISOString();
    posts.unshift(post);
    this.save(posts);
    return posts;
  },
  update:function(id,data){
    var posts=this.getAll();
    var idx=posts.findIndex(function(p){return p.id===id});
    if(idx>-1){Object.assign(posts[idx],data);this.save(posts)}
    return posts;
  },
  remove:function(id){
    var posts=this.getAll().filter(function(p){return p.id!==id});
    this.save(posts);
    return posts;
  },
  getByDate:function(year,month){
    return this.getAll().filter(function(p){
      var d=new Date(p.date);
      return d.getFullYear()===year&&d.getMonth()===month;
    });
  },
  getByDay:function(year,month,day){
    return this.getAll().filter(function(p){
      var d=new Date(p.date);
      return d.getFullYear()===year&&d.getMonth()===month&&d.getDate()===day;
    });
  }
};

/* ─── Sample Posts ──────────────────── */
var SAMPLE_POSTS=[
  {id:"s1",title:"第一次东湖骑行",date:"2026-06-15",image:"https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80",content:"今天和 friends 一起去东湖绿道骑行，全程 30 公里。\n\n沿途的风景真的很美，湖面波光粼粼，微风拂面。中午在湖边找了个树荫休息，吃了自带的三明治。\n\n回来的路上还拍了几张照片，以后要经常出来运动！",tags:["生活","骑行","摄影"]},
  {id:"s2",title:"读《代码整洁之道》有感",date:"2026-06-10",image:"https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80",content:"最近在啃《代码整洁之道》，真的是一本值得反复读的好书。\n\n印象最深的是关于命名的那一章——好的变量名本身就是最好的注释。\n\n之前写代码总是急着实现功能，命名很随意，现在回头看真的很难维护。准备以后写代码都按照书里的原则来。",tags:["阅读","编程"]},
  {id:"s3",title:"周末咖啡馆学习记",date:"2026-06-05",image:"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",content:"发现了一家藏在巷子里的安静咖啡馆。\n\n店里放的是爵士乐，人不多，非常适合带着电脑来学习。\n\n今天把 Vue.js 的官方文档过了一遍，对组件通信又有了新的理解。准备用 Vue 重构一下之前的项目。",tags:["生活","学习","咖啡"]}
];

/* ═══════════════════════════════════════════════════════════
   Render Functions
   ═══════════════════════════════════════════════════════════ */
function renderAll(){
  var d=SITE_DATA;
  document.title=d.name+" · 个人博客";

  // Avatar
  var av=document.getElementById("avatar");
  if(d.avatar) av.innerHTML='<img src="'+d.avatar+'" alt="'+d.name+'" />';
  else av.textContent=d.name.charAt(0);

  document.getElementById("hero-name").innerHTML=d.name+' <span>.</span>';
  document.getElementById("hero-bio").textContent=d.bio;
  document.getElementById("hero-location").innerHTML='📍 '+d.location;

  // Social links
  var renderSocial=function(containerId){
    document.getElementById(containerId).innerHTML=d.social.map(function(s){
      return '<a href="'+s.url+'" class="social-link" target="_blank" rel="noopener">'+getIcon(s.icon)+' '+s.label+'</a>';
    }).join("");
  };
  renderSocial("social-links");
  renderSocial("about-social");

  // About
  document.getElementById("about-text").innerHTML=d.about.map(function(p){
    return "<p>"+p+"</p>";
  }).join("");

  // Daily Life
  document.getElementById("daily-grid").innerHTML=d.dailyLife.map(function(item){
    return '<div class="daily-card">'+
      '<div class="daily-emoji">'+item.emoji+'</div>'+
      '<div class="daily-title">'+item.title+'</div>'+
      '<div class="daily-desc">'+item.desc+'</div>'+
    '</div>';
  }).join("");

  // Footer
  document.getElementById("footer-text").textContent=d.footer;
  document.getElementById("footer-text2").textContent=d.footer;

  // Render posts
  renderPosts();
  renderCalendar();
}

function renderPosts(){
  var posts=Posts.getAll();
  var renderGrid=function(containerId,list,limit){
    var el=document.getElementById(containerId);
    var items=limit?list.slice(0,limit):list;
    el.innerHTML=items.map(function(p){
      var d=new Date(p.date);
      var dateStr=d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日";
      return '<div class="post-card" onclick="openPostDetail(\''+p.id+'\')">'+
        (p.image?'<img class="post-card-image" src="'+p.image+'" alt="" onerror="this.style.display=\'none\'" />':'<div class="post-card-image" style="background:var(--gradient);display:flex;align-items:center;justify-content:center;font-size:2rem">📝</div>')+
        '<div class="post-card-body">'+
        '<div class="post-card-date">📅 '+dateStr+'</div>'+
        '<div class="post-card-title">'+p.title+'</div>'+
        '<div class="post-card-excerpt">'+(p.content||"").substring(0,120)+'</div>'+
        (p.tags&&p.tags.length?'<div class="post-card-tags">'+p.tags.map(function(t){return '<span class="post-card-tag">#'+t+'</span>'}).join("")+'</div>':'')+
        '</div></div>';
    }).join("");
    if(!items.length) el.innerHTML='<div style="text-align:center;padding:40px;color:var(--text3);font-size:.9rem">还没有日记 ✍️ 点击右上角写第一篇吧</div>';
  };
  renderGrid("home-posts",posts,3);
  renderGrid("blog-posts",posts);
}

/* ═══════════════════════════════════════════════════════════
   Post Detail
   ═══════════════════════════════════════════════════════════ */
function openPostDetail(id){
  var posts=Posts.getAll();
  var p=posts.find(function(x){return x.id===id});
  if(!p)return;
  var d=new Date(p.date);
  var dateStr=d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日";
  document.getElementById("post-detail-content").innerHTML=
    (p.image?'<img class="pd-image" src="'+p.image+'" alt="" onerror="this.style.display=\'none\'" />':'')+
    '<h1 class="pd-title">'+p.title+'</h1>'+
    '<div class="pd-meta"><span>📅 '+dateStr+'</span>'+(p.tags&&p.tags.length?'<span>🏷 '+p.tags.join(" · ")+'</span>':'')+'</div>'+
    '<div class="pd-content">'+(p.content||"")+'</div>';
  // Hide main pages, show detail
  document.querySelectorAll(".page").forEach(function(el){el.classList.remove("active")});
  document.getElementById("post-detail").classList.add("active");
}

function closePostDetail(){
  document.getElementById("post-detail").classList.remove("active");
  navigate(window.location.hash||"#home");
}

/* ═══════════════════════════════════════════════════════════
   Editor
   ═══════════════════════════════════════════════════════════ */
function openEditor(id){
  var overlay=document.getElementById("editor-overlay");
  document.getElementById("edit-id").value=id||"";
  document.getElementById("delete-btn").style.display=id?"inline-block":"none";

  if(id){
    var posts=Posts.getAll();
    var p=posts.find(function(x){return x.id===id});
    if(p){
      document.getElementById("post-title").value=p.title;
      document.getElementById("post-date").value=p.date;
      document.getElementById("post-image").value=p.image||"";
      document.getElementById("post-content").value=p.content||"";
      document.getElementById("post-tags").value=(p.tags||[]).join(" ");
    }
  } else {
    document.getElementById("post-title").value="";
    document.getElementById("post-date").value=new Date().toISOString().slice(0,10);
    document.getElementById("post-image").value="";
    document.getElementById("post-content").value="";
    document.getElementById("post-tags").value="";
  }
  overlay.classList.add("open");
}

function closeEditor(){
  document.getElementById("editor-overlay").classList.remove("open");
}

function savePost(){
  var id=document.getElementById("edit-id").value;
  var title=document.getElementById("post-title").value.trim();
  var date=document.getElementById("post-date").value;
  var image=document.getElementById("post-image").value.trim();
  var content=document.getElementById("post-content").value.trim();
  var tagsStr=document.getElementById("post-tags").value.trim();
  var tags=tagsStr?tagsStr.split(/\s+/):[];

  if(!title||!content){showToast("请填写标题和内容");return}
  if(!date) date=new Date().toISOString().slice(0,10);

  if(id){
    Posts.update(id,{title:title,date:date,image:image,content:content,tags:tags});
    showToast("✅ 已更新");
  } else {
    Posts.add({title:title,date:date,image:image,content:content,tags:tags});
    showToast("✅ 已发布");
  }
  closeEditor();
  renderPosts();
  renderCalendar();
}

function deletePost(){
  if(!confirm("确定删除这篇日记吗？"))return;
  var id=document.getElementById("edit-id").value;
  if(id){Posts.remove(id);closeEditor();renderPosts();renderCalendar();showToast("🗑 已删除")}
}

/* ═══════════════════════════════════════════════════════════
   Calendar
   ═══════════════════════════════════════════════════════════ */
var calYear,calMonth;

function renderCalendar(){
  var now=new Date();
  calYear=calYear||now.getFullYear();
  calMonth=calMonth!==undefined?calMonth:now.getMonth();
  var posts=Posts.getAll();

  // Calculate days in month
  var firstDay=new Date(calYear,calMonth,1).getDay(); // 0=Sun
  var daysInMonth=new Date(calYear,calMonth+1,0).getDate();
  var daysInPrev=new Date(calYear,calMonth,0).getDate();

  // Build post lookup
  var postMap={};
  posts.forEach(function(p){
    var d=new Date(p.date);
    if(d.getFullYear()===calYear&&d.getMonth()===calMonth){
      var day=d.getDate();
      if(!postMap[day]) postMap[day]=[];
      postMap[day].push(p);
    }
  });

  var monthNames=["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"];
  document.getElementById("cal-month-label").textContent=calYear+"年 "+monthNames[calMonth];

  var html="";
  // Day headers
  ["日","一","二","三","四","五","六"].forEach(function(d){html+='<div class="cal-day-name">'+d+'</div>'});

  // Fill in days
  var today=new Date();
  for(var i=0;i<firstDay;i++){
    html+='<div class="cal-day other-month">'+(daysInPrev-firstDay+1+i)+'</div>';
  }
  for(var d=1;d<=daysInMonth;d++){
    var isToday=today.getFullYear()===calYear&&today.getMonth()===calMonth&&today.getDate()===d;
    var hasPost=postMap[d]&&postMap[d].length;
    html+='<div class="cal-day'+(isToday?" today":"")+(hasPost?" has-post":"")+'" onclick="showDayPosts('+d+')">'+d+'</div>';
  }
  // Remaining cells
  var totalCells=firstDay+daysInMonth;
  var remaining=7-(totalCells%7);
  if(remaining<7){
    for(var i=1;i<=remaining;i++){
      html+='<div class="cal-day other-month">'+i+'</div>';
    }
  }
  document.getElementById("cal-grid").innerHTML=html;

  // Show today's posts by default
  showDayPosts(today.getDate());
}

function prevMonth(){
  calMonth--;
  if(calMonth<0){calMonth=11;calYear--}
  renderCalendar();
}
function nextMonth(){
  calMonth++;
  if(calMonth>11){calMonth=0;calYear++}
  renderCalendar();
}

function showDayPosts(day){
  var posts=Posts.getByDay(calYear,calMonth,day);
  var container=document.getElementById("cal-posts");
  if(!posts.length){
    container.innerHTML='<h3>📅 '+calYear+'年'+(calMonth+1)+'月'+day+'日</h3><div class="cal-post-empty">这天没有日记</div>';
    return;
  }
  container.innerHTML='<h3>📅 '+calYear+'年'+(calMonth+1)+'月'+day+'日 ('+posts.length+'篇)</h3>';
  posts.forEach(function(p){
    container.innerHTML+='<div class="cal-post-item" onclick="openPostDetail(\''+p.id+'\')">'+
      '<div class="cal-post-dot"></div>'+
      '<div class="cal-post-title">'+p.title+'</div>'+
    '</div>';
  });
}

/* ═══════════════════════════════════════════════════════════
   SPA Router
   ═══════════════════════════════════════════════════════════ */
function navigate(hash){
  var page=hash.replace("#","")||"home";
  // Update pages
  document.querySelectorAll(".page").forEach(function(el){el.classList.remove("active")});
  document.getElementById("post-detail").classList.remove("active");
  var target=document.getElementById("page-"+page);
  if(target) target.classList.add("active");
  // Update nav
  document.querySelectorAll(".nav-links a").forEach(function(a){a.classList.remove("active")});
  var navLink=document.querySelector('.nav-links a[data-page="'+page+'"]');
  if(navLink) navLink.classList.add("active");
}

window.addEventListener("hashchange",function(){
  navigate(window.location.hash);
  if(window.location.hash==="#calendar") renderCalendar();
  if(window.location.hash==="#blog"||window.location.hash==="#home") renderPosts();
});

/* ═══════════════════════════════════════════════════════════
   Theme
   ═══════════════════════════════════════════════════════════ */
(function initTheme(){
  var btn=document.getElementById("theme-btn");
  var saved=localStorage.getItem("theme");
  var pd=window.matchMedia("(prefers-color-scheme:dark)").matches;
  function apply(t){document.documentElement.setAttribute("data-theme",t);btn.textContent=t==="dark"?"☀️":"🌙"}
  if(saved) apply(saved);else if(pd) apply("dark");else apply("light");
  btn.addEventListener("click",function(){
    var c=document.documentElement.getAttribute("data-theme");
    apply(c==="dark"?"light":"dark");
    localStorage.setItem("theme",c==="dark"?"light":"dark");
  });
})();

/* ═══════════════════════════════════════════════════════════
   Toast
   ═══════════════════════════════════════════════════════════ */
var toastTimer;
function showToast(msg){
  var t=document.getElementById("toast");
  t.textContent=msg;t.classList.add("visible");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("visible")},2500);
}

/* ═══════════════════════════════════════════════════════════
   Init
   ═══════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded",function(){
  renderAll();
  // Set today date in editor
  document.getElementById("post-date").value=new Date().toISOString().slice(0,10);
  // Handle initial hash
  if(window.location.hash) navigate(window.location.hash);
});
