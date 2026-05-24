var navLinks= document.getElementById("navLinks");

function showmenu(){
    navLinks.style.right="0";
}   
function hidemenu(){
    navLinks.style.right="-200px";
}

// document.addEventListener('contextmenu', event => event.preventDefault());
// Function to show branches on hover
function showBranches(course) {
    if (course === 'btech') {
      document.getElementById("btech-branches").style.display = "block";
      document.getElementById("btech-img").style.opacity = "0";
    } else if (course === 'mba') {
      document.getElementById("mba-branches").style.display = "block";
      document.getElementById("mba-img").style.opacity = "0";
    }
  }
  
  // Function to hide branches when hover is removed
  function hideBranches(course) {
    if (course === 'btech') {
      document.getElementById("btech-branches").style.display = "none";
      document.getElementById("btech-img").style.opacity = "1";
    } else if (course === 'mba') {
      document.getElementById("mba-branches").style.display = "none";
      document.getElementById("mba-img").style.opacity = "1";
    }
  }
  