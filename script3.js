const counters = document.querySelectorAll(".counter h2");

const section = document.querySelector(".counter-section");

function startCounter() {

    counters.forEach(counter => {

        const target = Number(counter.getAttribute("data-target"));

        let current = 0;

        const increment = target / 100;

        const updateCounter = setInterval(function() {

            current += increment;

            if (current >= target) {
                counter.innerText = target;
                clearInterval(updateCounter);
            } else {
                counter.innerText = Math.ceil(current);
            }

        }, 20);

    });

}

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter();

            observer.unobserve(section);

        }

    });

});

observer.observe(section);