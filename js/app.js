// ===== Intro Animation Sequence =====
var introTimeouts = [];
(function () {
  var hello = document.getElementById('intro-hello');
  var welcome = document.getElementById('intro-welcome');
  var continueBlock = document.getElementById('intro-continue');

  // Step 1: Show "Hello!"
  introTimeouts.push(setTimeout(function () {
    hello.classList.add('visible');
  }, 400));

  // Step 2: Fade out "Hello!"
  introTimeouts.push(setTimeout(function () {
    hello.classList.remove('visible');
  }, 2200));

  // Step 3: Show "Welcome To Cerm_ Projects"
  introTimeouts.push(setTimeout(function () {
    welcome.classList.add('visible');
  }, 3000));

  // Step 4: Fade out welcome
  introTimeouts.push(setTimeout(function () {
    welcome.classList.remove('visible');
  }, 5200));

  // Step 5: Show Continue button + description
  introTimeouts.push(setTimeout(function () {
    continueBlock.classList.add('visible');
  }, 6000));
})();

// ===== Skip Intro =====
function skipIntro() {
  // Clear all pending animation timeouts
  introTimeouts.forEach(function (t) { clearTimeout(t); });
  introTimeouts = [];

  // Jump straight to the main menu
  showMainMenu();
}

// ===== Show Main Menu (after intro) =====
function showMainMenu() {
  var overlay = document.getElementById('intro-overlay');
  var nav = document.getElementById('top-nav');
  var menu = document.getElementById('main-menu');
  var projects = document.getElementById('projects-content');

  // Hide intro
  overlay.classList.add('hidden');

  // Show nav and main menu
  setTimeout(function () {
    nav.classList.add('visible');
    menu.classList.remove('hidden');
    menu.classList.add('visible');
  }, 300);

  // Make sure projects is hidden
  projects.classList.remove('visible');
}

// ===== Show Projects Page =====
function showProjects() {
  var menu = document.getElementById('main-menu');
  var projects = document.getElementById('projects-content');

  // Hide main menu
  menu.classList.remove('visible');
  menu.classList.add('hidden');

  // Show projects after brief delay
  setTimeout(function () {
    projects.classList.add('visible');
  }, 400);
}

// ===== Go Back to Main Menu =====
function goToMainMenu() {
  var menu = document.getElementById('main-menu');
  var projects = document.getElementById('projects-content');

  // Hide projects
  projects.classList.remove('visible');

  // Show main menu after brief delay
  setTimeout(function () {
    menu.classList.remove('hidden');
    menu.classList.add('visible');
  }, 400);
}

// ===== Toggle Code Viewer =====
function toggleCode(id) {
  var viewer = document.getElementById(id);
  viewer.classList.toggle('open');
}
