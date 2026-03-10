let crossImg = document.getElementById('cross');
let tulip = document.getElementById('tulip');

crossImg.addEventListener('click' , ()=>{
    tulip.style.display = 'none';
   let para = document.createElement('p');
para.innerHTML = 'stop seeing this ad?';
para.style.color = 'red';
tulip.appendChild(para);
})