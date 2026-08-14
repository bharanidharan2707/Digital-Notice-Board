let notices = JSON.parse(localStorage.getItem("notices")) || [

{
title:"Internal Exam Schedule",
category:"Academic",
date:"2026-08-15",
description:"Internal exams begin next week."
},

{
title:"Hackathon Registration",
category:"Events",
date:"2026-08-18",
description:"Register before the deadline."
},

{
title:"Football Trials",
category:"Sports",
date:"2026-08-20",
description:"Trials at the college ground."
}

];

const container = document.getElementById("noticeContainer");

function saveData(){

localStorage.setItem("notices",JSON.stringify(notices));

}

function displayNotices(){

if(!container) return;

container.innerHTML="";

const search=document.getElementById("search")?.value.toLowerCase()||"";
const category=document.getElementById("categoryFilter")?.value||"All";

notices
.filter(n=>
n.title.toLowerCase().includes(search) &&
(category==="All" || n.category===category)
)

.forEach((notice,index)=>{

container.innerHTML+=`
<div class="card">

<h3>${notice.title}</h3>

<div class="badge">${notice.category}</div>

<div class="date">${notice.date}</div>

<p>${notice.description}</p>

<button class="delete-btn" onclick="deleteNotice(${index})">
Delete
</button>

</div>
`;

});

}

function deleteNotice(index){

notices.splice(index,1);

saveData();

displayNotices();

}

if(document.getElementById("noticeForm")){

document.getElementById("noticeForm").addEventListener("submit",function(e){

e.preventDefault();

const notice={

title:document.getElementById("title").value,

category:document.getElementById("category").value,

date:document.getElementById("date").value,

description:document.getElementById("description").value

};

notices.unshift(notice);

saveData();

window.location.href="index.html";

});

}

document.getElementById("search")?.addEventListener("input",displayNotices);
document.getElementById("categoryFilter")?.addEventListener("change",displayNotices);

displayNotices();