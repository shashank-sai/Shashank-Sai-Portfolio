const nav=document.getElementById('nav');
const menu=document.getElementById('menuToggle');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const skills={
 ai:{title:'Artificial Intelligence Ecosystem',items:['Machine Learning','Deep Learning','Neural Networks','LSTM','Autoencoders','NLP','BERT','Computer Vision','Time-Series Modeling','Anomaly Detection']},
 programming:{title:'Programming',items:['Python','Java','SQL','JavaScript','HTML','CSS','C#','Git']},
 frameworks:{title:'Frameworks & Libraries',items:['TensorFlow','Keras','PyTorch','Scikit-learn','Pandas','NumPy','Matplotlib','Flask','Flask-SocketIO','Firebase','React','Node.js']},
 design:{title:'Design & Tools',items:['Graphic Design','UI/UX','Figma','Adobe Creative Cloud','Canva','Visual Identity','Poster Design','Social Media Design','Branding','Creative Direction']},
 professional:{title:'Professional Skills',items:['Team Leadership','Creative Direction','Communication','Project Coordination','Problem Solving','Presentation','Event Production','Mentoring','Visual Storytelling']}
};
const universe=document.getElementById('skillUniverse');
function renderSkill(key){const s=skills[key];universe.innerHTML=`<h3>⌘ ${s.title}</h3><div class="skill-pills">${s.items.map(x=>`<span>${x}</span>`).join('')}</div>`}
renderSkill('ai');
document.querySelectorAll('#skillTabs button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('#skillTabs button').forEach(x=>x.classList.remove('active'));btn.classList.add('active');renderSkill(btn.dataset.tab)}));

const header=document.querySelector('.site-header');
window.addEventListener('scroll',()=>{header.style.boxShadow=window.scrollY>20?'0 8px 40px rgba(0,0,0,.25)':'none'});
