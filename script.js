function getTime() {
    var time = new Date().toLocaleString();
    var disTime = document.querySelector("#timeIs");
    disTime.innerHTML = time
};
setInterval(getTime, 1000);

// Hack club jam code
// Make the DIV element draggable:
dragElement(document.getElementById("window"));
dragElement(document.getElementById("blog"));

// Step 1: Define a function called `dragElement` that makes an HTML element draggable.
function dragElement(element) {
  // Step 2: Set up variables to keep track of the element's position.
  var initialX = 0;
  var initialY = 0;
  var currentX = 0;
  var currentY = 0;

  // Step 3: Check if there is a special header element associated with the draggable element.
  if (document.getElementById(element.id + "title-bar")) {
    // Step 4: If present, assign the `dragpointerDown` function to the header's `onpointerdown` event.
    // This allows you to drag the window around by its header.
    document.getElementById(element.id + "title-bar").onpointerdown = startDragging;
  } else {
    // Step 5: If not present, assign the function directly to the draggable element's `onpointerdown` event.
    // This allows you to drag the window by holding down anywhere on the window.
    element.onpointerdown = startDragging;
  }

  // Step 6: Define the `startDragging` function to capture the initial pointer position and set up event listeners.
  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    // Step 7: Get the pointer cursor position at startup.
    initialX = e.clientX;
    initialY = e.clientY;
    // Step 8: Set up event listeners for pointer movement (`elementDrag`) and pointer button release (`closeDragElement`).
    document.onpointerup = stopDragging;
    document.onpointermove = dragElement;
  }

  // Step 9: Define the `elementDrag` function to calculate the new position of the element based on pointer movement.
  function dragElement(e) {
    e = e || window.event;
    e.preventDefault();
    // Step 10: Calculate the new cursor position.
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    // Step 11: Update the element's new position by modifying its `top` and `left` CSS properties.
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  // Step 12: Define the `stopDragging` function to stop tracking pointer movement by removing the event listeners.
  function stopDragging() {
    document.onpointerup = null;
    document.onpointermove = null;
  }
}

var welcomeScreen = document.querySelector("#window")

function closeWindow(element) {
  element.style.display = "none"
}
function openWindow(element) {
  element.style.display = "block"
}

var welcomeScreenClose = document.querySelector("#welcomeClose")

var welcomeScreenOpen = document.querySelector("#welcomeOpen")

welcomeScreenClose.addEventListener("click", function() {
  closeWindow(welcomeScreen);
});

welcomeScreenOpen.addEventListener("click", function() {
  openWindow(welcomeScreen);
});



var blogScreen = document.querySelector("#blog")

var blogScreenClose = document.querySelector("#blogClose")

var blogScreenOpen = document.querySelector("#blogOpen")

blogScreenClose.addEventListener("click", function() {
  closeWindow(blogScreen);
});

blogScreenOpen.addEventListener("click", function() {
  openWindow(blogScreen);
});

closeWindow(blogScreen);

//from previous project, was sky the limit?

(function() {
  function readTheme() {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }
  function writeTheme(value) {
    try {
      localStorage.setItem('theme', value);
    } catch {
    }
  }
  const storedTheme = readTheme();
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme === 'dark' || storedTheme === 'light'
    ? storedTheme
    : (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', initialTheme);

  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      writeTheme(next);
    });
  }
})();