
document.querySelectorAll('form').forEach(form=>{
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const note=form.querySelector('.form-note');
    if(note) note.textContent='Thank you. This is a demo form — your submission was not sent.';
  });
});
const menu=document.querySelector('.mobile-menu');
if(menu){
  menu.addEventListener('click',()=>{
    const links=document.querySelector('.nav-links');
    links.style.display = links.style.display==='flex' ? 'none' : 'flex';
    links.style.flexDirection='column';
    links.style.position='absolute';
    links.style.top='76px';
    links.style.left='0';
    links.style.right='0';
    links.style.padding='20px';
    links.style.background='#030b1b';
  });
}
