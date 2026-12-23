const $=s=>document.querySelector(s);
const val=id=>$('#'+id).value;
function draw(){let cv=$('#moire'),ctx=cv.getContext('2d'),w=cv.width,h=cv.height,p=val('pattern'),spacing=+val('spacing')*1.6,angle=+val('angle')*Math.PI/180,shift=+val('shift')*1.5;ctx.fillStyle='#e7edfc';ctx.fillRect(0,0,w,h);function layer(rot,dx){ctx.save();ctx.translate(w/2+dx,h/2);ctx.rotate(rot);ctx.strokeStyle='#355ac3';ctx.lineWidth=2;ctx.globalAlpha=.78;ctx.beginPath();if(p==='circles'){for(let r=spacing;r<750;r+=spacing){ctx.moveTo(r,0);ctx.arc(0,0,r,0,Math.PI*2)}}else {for(let x=-1000;x<1000;x+=spacing){ctx.moveTo(x,-1000);ctx.lineTo(x,1000);if(p==='grid'){ctx.moveTo(-1000,x);ctx.lineTo(1000,x)}}}ctx.stroke();ctx.restore()}layer(0,0);layer(angle,shift);$('#angleOut').textContent=val('angle')+'°';$('#shiftOut').textContent=val('shift')+' px';$('#spacingOut').textContent=val('spacing')+' px'}
['pattern','angle','shift','spacing'].forEach(id=>$('#'+id).addEventListener('input',draw));
$('#reset').addEventListener('click',()=>{$('#pattern').value='lines';$('#angle').value=8;$('#shift').value=0;$('#spacing').value=12;draw()});
draw();
