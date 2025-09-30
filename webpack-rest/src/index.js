    import "./styles.css";
    import { loadPage } from "./loadpage.js"
    import { menu } from "./menu.js"
    import { about} from "./about.js"

loadPage()

function tabSwitch(){
  
   const homeButton = document.querySelector(".home");
   const menuButton = document.querySelector(".menu");
   const aboutButton = document.querySelector(".about");

   homeButton.addEventListener("click",()=>{
      document.getElementById(`content`).innerHTML = "";

      loadPage()
   })

   menuButton.addEventListener("click",()=>{
      document.getElementById(`content`).innerHTML = "";

      menu()
   })


   aboutButton.addEventListener("click",()=>{
      document.getElementById(`content`).innerHTML = "";

      about()
   })

}


tabSwitch()