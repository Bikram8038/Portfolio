var tablinks=document.getElementsByClassName("tab-links");
var tabcontents=document.getElementsByClassName("tab-contents")
var actab=document.getElementsByClassName("active-tab")

function opentab(tabname){
    for(var tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(var tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    // for add classname in experence and education
    event.currentTarget.classList.add('active-link')
    document.getElementById(tabname).classList.add("active-tab")
}