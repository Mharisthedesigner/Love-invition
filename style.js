
        // Loader remove after 2s
    setTimeout(() => {
        document.getElementById('loader').style.transform = 'translateY(-100%)';
    }, 2000);


    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const stage = document.getElementById('stage');

    // keep track to prevent accidental clicking
    let moving = false;

    function placeButtonRandomly(btn){
      const rect = stage.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const padding = 12; // keep away from edges

      const maxX = rect.width - btnRect.width - padding;
      const maxY = rect.height - btnRect.height - padding;
      const x = Math.max(padding, Math.random() * maxX);
      const y = Math.max(padding, Math.random() * maxY);

      btn.style.position = 'absolute';
      btn.style.left = x + 'px';
      btn.style.top = y + 'px';
      btn.style.transition = 'left 0.12s ease, top 0.12s ease';
    }

    // initial relative container to position absolute noBtn
    stage.style.position = 'relative';

    // first place the no button near the yes button to begin
    window.addEventListener('load', ()=>{
      const yesRect = yesBtn.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      // place no button a bit to the right
      const initialX = Math.min(stageRect.width - 90, yesRect.left - stageRect.left + yesRect.width + 14);
      const initialY = yesRect.top - stageRect.top;
      noBtn.style.position = 'absolute';
      noBtn.style.left = (initialX) + 'px';
      noBtn.style.top = (initialY) + 'px';
    });

    // move away when mouse gets close
    stage.addEventListener('mousemove', (e)=>{
      const btnRect = noBtn.getBoundingClientRect();
      const mouseX = e.clientX, mouseY = e.clientY;
      const bx = btnRect.left + btnRect.width/2;
      const by = btnRect.top + btnRect.height/2;
      const dx = mouseX - bx; const dy = mouseY - by;
      const dist = Math.sqrt(dx*dx + dy*dy);

      // if mouse within 120px, jump
      if(dist < 120){
        // avoid too many triggers
        if(!moving){
          moving = true;
          // try several attempts to find a new spot farther from mouse
          for(let i=0;i<6;i++){
            placeButtonRandomly(noBtn);
          }
          setTimeout(()=> moving=false, 180);
        }
      }
    });

    // also move on focus (keyboard), touchstart and hover
    noBtn.addEventListener('mouseenter', ()=>{ if(!moving){ placeButtonRandomly(noBtn); } });
    noBtn.addEventListener('focus', ()=>{ placeButtonRandomly(noBtn); });
    noBtn.addEventListener('touchstart', (e)=>{ e.preventDefault(); placeButtonRandomly(noBtn); });

    // if user somehow clicks no, we gently refuse
    noBtn.addEventListener('click', ()=>{
      alert('Acha... yaahan tak to aap mujhse waada kar rahe ho! 😅');
      placeButtonRandomly(noBtn);
    });

// Yes flow - confetti + message
yesBtn.addEventListener('click', ()=>{
  launchConfetti();
  setTimeout(()=>{
    const center = document.createElement('div');
    center.style.position = 'fixed';
    center.style.left = '50%';
    center.style.top = '50%';
    center.style.transform = 'translate(-50%,-50%)';
    center.style.background = '#0f1022'; // Dark background
    center.style.padding = '28px';
    center.style.borderRadius = '14px';
    center.style.boxShadow = '0 14px 60px rgba(2,6,23,0.6)';
    center.style.zIndex = 99999;
    center.style.textAlign = 'center';
    center.style.color = '#ffffff'; // White text

    center.innerHTML = `
      <h2 style="margin:0 0 8px;color:#ffffff">She said YES! 💍</h2>
      <p style="margin:0 0 12px;color:#ffffff">Shukriya — yeh pal yaadgar rahega.</p>
      <button id="close" style="padding:10px 14px;border-radius:8px;border:0;cursor:pointer">Close</button>
    `;

    document.body.appendChild(center);
    document.getElementById('close').addEventListener('click', ()=> center.remove());
  },700);
});

    function launchConfetti(){
      const canvas = document.getElementById('confetti');
      const ctx = canvas.getContext('2d');
      const DPR = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * DPR;
      canvas.height = window.innerHeight * DPR;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(DPR,DPR);

      const pieces = [];
      const colors = ['#ff6b81','#ffd166','#6cf07e','#7ad3ff','#c680ff'];
      for(let i=0;i<120;i++){
        pieces.push({
          x: Math.random()*window.innerWidth,
          y: Math.random()*-window.innerHeight,
          w: 6 + Math.random()*8,
          h: 8 + Math.random()*10,
          cx: Math.random()*2-1,
          cy: 1+Math.random()*3,
          rot: Math.random()*360,
          color: colors[Math.floor(Math.random()*colors.length)],
        });
      }

      let running = true;
      function frame(){
        ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
        for(const p of pieces){
          p.x += p.cx*2;
          p.y += p.cy;
          p.rot += p.cx*4;
          ctx.save();
          ctx.translate(p.x,p.y);
          ctx.rotate(p.rot*Math.PI/180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
          ctx.restore();
        }
        // stop when pieces are off screen
        if(pieces.every(p=>p.y>window.innerHeight+50)){
          running=false; ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
        }
        if(running) requestAnimationFrame(frame);
      }
      frame();
    }

    // keep canvas sized on resize
    window.addEventListener('resize', ()=>{
      const canvas = document.getElementById('confetti');
      const DPR = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * DPR;
      canvas.height = window.innerHeight * DPR;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    });