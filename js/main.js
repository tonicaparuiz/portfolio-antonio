const texts = [
    "Banking Systems",
    "COBOL Developer",
    "Automation Tester",
    "Angular Developer"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    const typing = document.getElementById("typing");

    typing.textContent =
        texts[textIndex].slice(0, charIndex);

    charIndex++;

    if (charIndex > texts[textIndex].length) {

        setTimeout(() => {

            charIndex = 0;
            textIndex =
                (textIndex + 1) % texts.length;

        }, 1500);

    }

    setTimeout(typeEffect, 100);
}

typeEffect();

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    });

document.querySelectorAll(".hidden")
    .forEach(el => observer.observe(el));

const counters =
    document.querySelectorAll(".counter");

counters.forEach(counter => {

    const update = () => {

        const target =
            +counter.dataset.target;

        const current =
            +counter.innerText;

        const increment =
            target / 50;

        if (current < target) {

            counter.innerText =
                Math.ceil(current + increment);

            setTimeout(update, 30);

        } else {

            counter.innerText = target;

        }

    };

    update();

});

particlesJS("particles-js", {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#ffffff"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.25,
            random: false,
            anim: {
                enable: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.2,
            width: 1
        },
        move: {
            enable: true,
            speed: 1.5,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: false,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: "window",
        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            repulse: {
                distance: 60,
                duration: 0.4
            },
            push: {
                particles_nb: 8
            }
        }
    },
    retina_detect: true
});