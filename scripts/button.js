// download buttom
//gsap.registerPlugin(MorphSVGPlugin);

document.querySelectorAll('.button-download').forEach(element => {
  let arrow = element.querySelector('.arrow'),
      line = element.querySelector('.line'),
      linePath = element.querySelector('.line path'),
      check = element.querySelector('.check');

  element.addEventListener('click', e => {
    e.preventDefault()
    if(!element.classList.contains('active')) {
      element.classList.add('active');
      gsap.to(arrow, {
        keyframes: [ {
          '--r': '30deg',
          '--y': '-8px',
          duration: .4,
          ease: 'power2.out'
        }, {
          '--r': '0deg',
          '--y': '6px',
          duration: .2,
          ease: 'power2.out',
        }, {
          '--r': '0deg',
          '--y': '0px',
          duration: .7,
          ease: 'elastic.out(1, .5)',
          onComplete() {
            gsap.to(arrow, {
              scale: 0,
              y: 5,
              '--transOrigin': 'bottom center',
              duration: .2,
              ease: 'power2.in'
            })
            gsap.to(line, {
              '--sd': 15.9,
              '--y': '1px',
              '--x': '-3px',
              '--r': '45deg',
              '--text': 'var(--check)',
              duration: .5,
              ease: 'power3.out',
              onComplete() {
                gsap.to(check, {
                  keyframes: [{
                    '--sd': 54,
                    duration: .25,
                    onStart() {
                      gsap.to(line, {
                        opacity: 0,
                        duration: .1
                      })
                    }
                  }, {
                    '--sd': 51,
                    duration: 1,
                    ease: 'elastic.out(1, .5)'
                  }],
                  onComplete:allDone
                })
              }
            })
          }
        }]
      })
      function allDone(){
        setTimeout(() => {
          gsap.to(check, {
            opacity: 0,
            scale: 0,
            duration: .3,
            ease: 'power2.out',
            clearProps: true
          })
          gsap.to(arrow, {
            delay: .2,
            opacity: 1,
            scale: 1,
            '--transOrigin': 'center',
            duration: .3,
            y: 0,
            clearProps: true
          })
          gsap.to(line, {
            keyframes: [{
              delay: .2,
              '--y': '0px',
              '--x': '0px',
              '--r': '0deg',
              '--text': '#fff',
              duration: 0,
              opacity: 1
            },{
              '--sd': 0,
              duration: .3,
              ease: 'power2.out',
              clearProps: true
            }]
          })
          element.classList.remove('active');
        }, 2000);
      }
    }
  })
})

document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.button-download');

    button.addEventListener('click', function(event) {
        event.preventDefault();
        const textDiv = this.querySelector('.text');
        const fileUrl = "./cv/cv_"+textDiv.id+".pdf";
        setTimeout(() => {
            window.open(fileUrl, '_blank'); // Abre en nueva pestaña (también descarga si el navegador lo permite)
        }, 2500);
    });
});