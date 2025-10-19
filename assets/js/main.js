


window.addEventListener('load', function () {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
      preloader.classList.add('deactivate');
      setTimeout(() => {
        preloader.remove(); // Remove from DOM
      }, 700); // match transition
    }
  });

  

  