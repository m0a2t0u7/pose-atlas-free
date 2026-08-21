const items=[
['001','気をつけ',['立ち','全身','静か'],'背筋を伸ばし、両腕を体の横にまっすぐ下ろした直立姿勢','図鑑の基準形。他のポーズと見比べる軸として便利。'],
['002','片足重心',['立ち','全身','日常'],'体重を右足にかけ、腰を右に流して立っている自然な立ち姿','「腰を流して」を入れると、棒立ちを避けやすい。'],
['003','腕組み',['立ち','手・腕','自信'],'胸の前で腕を組み、少し顎を引いて正面を見ている立ち姿','華奢に見せたい場合は「腕を軽く組む」と指定する。'],
['004','片手を腰',['立ち','手・腕','自信'],'右手を腰に当て、左腕は自然に下ろして立っている','左右を明記すると、両手が腰へ行く失敗を防ぎやすい。'],
['005','仁王立ち',['立ち','全身','自信'],'足を肩幅より広く開き、両手を腰に当てて胸を張っている','足の開き幅を明記すると力強さが伝わる。'],
['006','後ろ手に組む',['立ち','背中','静か'],'両手を背中側で組み、少し前かがみになって正面を見ている','手が背後に隠れるため、比較的破綻しにくい。'],
['007','手を前で組む',['立ち','手・腕','静か'],'両手を体の前で軽く重ね、まっすぐ立って微笑んでいる','「軽く重ねる」と書くと、指が絡みにくい。'],
['008','ポケットに手',['立ち','手・腕','リラックス'],'両手をズボンのポケットに入れ、肩の力を抜いて立っている','ポケットのある服装とセットで使う。'],
['009','壁にもたれる',['立ち','背中','リラックス'],'背中を壁に預け、片足の裏を壁につけて立っている','背景に壁があることを明記すると接地感が出る。'],
['010','もじもじ',['立ち','脚','内向き'],'つま先を内側に向け、体の前で両手の指先を合わせて俯いている','「つま先を内側に」が内向きな印象の鍵。'],
['011','背中を向けて立つ',['立ち','背中','静か'],'完全に背中を向けて立ち、少しだけ顔を横に向けている後ろ姿','後ろ姿の衣装デザインも固定すると統一しやすい。'],
['012','半身に構える',['立ち','全身','自信'],'体を斜め45度に向け、顔だけ正面に向けて立っている','正面立ちよりも奥行きが出やすい角度。'],
['013','立ちすくむ',['立ち','全身','内向き'],'両腕を体の前で硬く握り、肩をすぼめて動けずにいる','「肩をすぼめる」で緊張を姿勢に反映できる。'],
['014','足を交差させて立つ',['立ち','脚','日常'],'右足を左足の前にクロスさせ、体重を後ろ足にかけて立っている','「前にクロス」と脚の前後関係を明記する。'],
['015','つま先立ち',['立ち','脚','元気'],'かかとを浮かせてつま先立ちになり、高い場所に手を伸ばしている','かかとを大きく浮かせると動きが伝わりやすい。'],
['016','片足立ち',['立ち','脚','元気'],'左足だけで立ち、右膝を曲げて後ろに持ち上げバランスを取っている','軸足と持ち上げる足を明確に指定する。'],
['017','バッグを肩にかける',['立ち','手・腕','小物'],'右肩にトートバッグをかけ、ストラップを右手で軽く握って立っている','バッグの種類と色を指定すると安定する。'],
['018','傘をさす',['立ち','手・腕','小物'],'右手で傘の柄を持ち、傘を軽く傾けて空を見上げている','傘全体を画面内に収める指定を加える。'],
['019','スマホを見る',['立ち','手・腕','日常'],'両手でスマートフォンを持ち、画面に目を落として立っている','「画面は無地、文字なし」で文字化けを防ぐ。'],
['020','買い物袋を提げる',['立ち','手・腕','小物'],'右手にエコバッグを提げ、袋の重みで右肩が少し下がっている','重みによる肩の傾きで小物の存在感が出る。'],
['021','マフラーに顔をうずめる',['立ち','顔まわり','静か'],'厚手のマフラーに口元をうずめ、肩をすくめて立っている','口元を隠しながら冬らしい感情を出せる。'],
['022','帽子を押さえる',['立ち','手・腕','小物'],'右手で帽子のつばを押さえ、風で髪がなびいている','髪と衣服がなびく方向をそろえる。'],
['023','腕時計を見る',['立ち','手・腕','日常'],'左手首を返して腕時計に目を落とし、少し急いだ表情をしている','文字盤は無地にすると細部が崩れにくい。'],
['024','髪をかき上げる',['立ち','手・腕','日常'],'右手で耳の上の髪を後ろにかき上げ、目線を斜め下に落としている','手の位置と視線を具体的に書く。']
].map(([id,name,tags,prompt,note])=>({id,name,tags,prompt,note,img:`images/pose-${id}.webp`}));

const $=s=>document.querySelector(s),grid=$('#grid'),search=$('#search'),chips=$('#chips'),count=$('#count'),empty=$('#empty'),veil=$('#veil');
let activeTag='',onlyFav=false,current=null;const favs=new Set(JSON.parse(localStorage.getItem('pose-atlas-favs')||'[]'));
const tags=['すべて','全身','手・腕','脚','背中','顔まわり','日常','小物','自信','リラックス','内向き','元気','静か'];
function esc(v){return v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fullPrompt(item){return item.prompt}
async function copyText(text,id){
  if(navigator.clipboard){try{await navigator.clipboard.writeText(text);return true}catch{}}
  if(id)openModal(id);const selection=window.getSelection();const range=document.createRange();range.selectNodeContents($('#modalPrompt'));selection.removeAllRanges();selection.addRange(range);return false
}
function save(){localStorage.setItem('pose-atlas-favs',JSON.stringify([...favs]))}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),1700)}
function renderChips(){chips.innerHTML=tags.map(t=>`<button class="chip ${((t==='すべて'&&!activeTag)||t===activeTag)?'active':''}" data-tag="${t}">${t}</button>`).join('')}
function filtered(){const q=search.value.trim().toLowerCase();return items.filter(x=>(!activeTag||x.tags.includes(activeTag))&&(!onlyFav||favs.has(x.id))&&(!q||[x.name,x.prompt,x.note,...x.tags].join(' ').toLowerCase().includes(q)))}
function render(){const list=filtered();count.textContent=`${list.length} POSES`;empty.hidden=!!list.length;grid.hidden=!list.length;grid.innerHTML=list.map(x=>`<li class="card"><button class="open" data-id="${x.id}" aria-label="${esc(x.name)}の詳細を開く"><div class="thumb"><img src="${x.img}" alt="${esc(x.name)}のポーズをとるキャラクター" loading="lazy"><span class="number">No.${x.id}</span></div><div class="card-info"><h3>${esc(x.name)}</h3><div class="card-tags">${x.tags.join(' · ')}</div></div></button><div class="card-foot"><button class="mini-copy" data-copy="${x.id}" type="button">⧉ ポーズをコピー</button><button class="mini-fav" data-fav="${x.id}" aria-label="お気に入りに${favs.has(x.id)?'登録済み':'追加'}">${favs.has(x.id)?'★':'☆'}</button></div></li>`).join('')}
function openModal(id){current=items.find(x=>x.id===id);if(!current)return;$('#modalImage').src=current.img;$('#modalImage').alt=`${current.name}のポーズ`;$('#modalId').textContent=`POSE No.${current.id}`;$('#modalTitle').textContent=current.name;$('#modalTags').textContent=current.tags.join(' · ');$('#modalPrompt').textContent=fullPrompt(current);$('#modalNote').textContent=current.note;updateModalFav();veil.classList.add('open');veil.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#modalClose').focus()}
function closeModal(){veil.classList.remove('open');veil.setAttribute('aria-hidden','true');document.body.style.overflow=''}
function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id);save();render();updateModalFav()}
function updateModalFav(){if(current)$('#favorite').textContent=favs.has(current.id)?'★ お気に入り済み':'☆ お気に入り'}
renderChips();render();
chips.addEventListener('click',e=>{const b=e.target.closest('[data-tag]');if(!b)return;activeTag=b.dataset.tag==='すべて'?'':b.dataset.tag;renderChips();render()});
search.addEventListener('input',render);$('#reset').onclick=()=>{search.value='';activeTag='';onlyFav=false;$('#favOnly').setAttribute('aria-pressed','false');renderChips();render()};
$('#favOnly').onclick=e=>{onlyFav=!onlyFav;e.currentTarget.setAttribute('aria-pressed',String(onlyFav));render()};
grid.addEventListener('click',async e=>{const copy=e.target.closest('[data-copy]');if(copy){const item=items.find(x=>x.id===copy.dataset.copy);if(!item)return;const copied=await copyText(fullPrompt(item),item.id);toast(copied?'ポーズプロンプトをコピーしました':'文章を選択しました。Ctrl＋Cでコピーしてください');return}const fav=e.target.closest('[data-fav]');if(fav){toggleFav(fav.dataset.fav);return}const open=e.target.closest('[data-id]');if(open)openModal(open.dataset.id)});
$('#randomHero').onclick=()=>{const list=filtered().length?filtered():items;openModal(list[Math.floor(Math.random()*list.length)].id)};
$('#modalClose').onclick=closeModal;veil.addEventListener('click',e=>{if(e.target===veil)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
$('#favorite').onclick=()=>current&&toggleFav(current.id);$('#copy').onclick=async()=>{if(!current)return;const copied=await copyText(fullPrompt(current),current.id);toast(copied?'ポーズプロンプトをコピーしました':'文章を選択しました。Ctrl＋Cでコピーしてください')};

