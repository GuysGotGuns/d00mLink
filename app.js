"use strict";
const p = window.D00MLINK_PROFILE || {};
const $ = id => document.getElementById(id);
const txt = (id, value) => { if (value) $(id).textContent = value; };
txt("contact-name",p.name);
txt("contact-role",p.role);
txt("role",p.role);
txt("bio",p.bio);
if(p.name){
  const heading = document.querySelector("h1");
  heading.firstChild.nodeValue = p.name;
  document.querySelector(".monogram").textContent = p.name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join("").toUpperCase();
  document.title = "D00mLink — " + p.name;
}
if(p.organisation){txt("contact-organisation",p.organisation);$("contact-organisation").hidden=false;}
function validHttps(value){
  try {const url=new URL(value);return url.protocol==="https:"?url.href:"";}catch{return "";}
}
function activateLink(id,url,external){
  if(!url)return;
  const original=$(id);
  const a=document.createElement("a");
  a.className=original.className;a.id=id;a.href=url;
  if(external){a.target="_blank";a.rel="noopener noreferrer";}
  while(original.firstChild)a.appendChild(original.firstChild);
  const label=a.querySelector(".pending");label.className="social-label";label.textContent="Open";
  original.replaceWith(a);
}
activateLink("linkedin-row",validHttps(p.linkedin),true);
activateLink("github-row",validHttps(p.github),true);
if(p.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) activateLink("email-row","mailto:"+encodeURIComponent(p.email).replace(/%40/g,"@"),false);
function escapeVCard(value){return String(value||"").replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");}
function currentUrl(){
 const url = new URL(location.href);url.hash="";url.search="";return url.protocol==="https:"||url.protocol==="http:"?url.href:"";
}
function makeCard(){
 const n=p.name||"Guy Oliver";const parts=n.trim().split(/\s+/);const last=parts.length>1?parts.pop():"";const first=parts.join(" ");
 const lines=["BEGIN:VCARD","VERSION:3.0","N:"+escapeVCard(last)+";"+escapeVCard(first)+";;;","FN:"+escapeVCard(n)];
 if(p.role) lines.push("TITLE:"+escapeVCard(p.role));
 if(p.organisation)lines.push("ORG:"+escapeVCard(p.organisation));
 if(p.email)lines.push("EMAIL;TYPE=INTERNET:"+escapeVCard(p.email));
 if(p.phone)lines.push("TEL;TYPE=CELL:"+escapeVCard(p.phone));
 const url=validHttps(p.website)||currentUrl();if(url)lines.push("URL:"+escapeVCard(url));
 lines.push("END:VCARD");
 return lines.join("\r\n")+"\r\n";
}
const contact=$("save-contact");
const blob=new Blob([makeCard()],{type:"text/vcard;charset=utf-8"});
contact.href=URL.createObjectURL(blob);
contact.download=(p.name||"D00mLink").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".vcf";
$("share").addEventListener("click", async()=>{
 const status=$("status");const url=currentUrl();
 if(!url){status.textContent="Publish this site first to share its public URL.";return;}
 try{
  if(navigator.share){await navigator.share({title:document.title,url});status.textContent="";}
  else if(navigator.clipboard){await navigator.clipboard.writeText(url);status.textContent="Profile link copied.";}
  else{window.prompt("Copy this profile URL:",url);}
 }catch(e){if(e.name!=="AbortError"){window.prompt("Copy this profile URL:",url);}}
});
