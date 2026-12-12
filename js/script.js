/*MOBILE MENU */

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

if (menuButton) {

    menuButton.addEventListener("click", function () {

        mobileMenu.classList.toggle("open");

    });

}


/*CLOSE MOBILE MENU AFTER CLICK*/

const mobileLinks = document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mobileMenu.classList.remove("open");

    });

});


/* SAFETY STATISTICS SCROLL ANIMATION */

const stats = document.querySelectorAll(
    ".stats-section .stat strong"
);

const statsSection = document.querySelector(".stats-section");

if (statsSection && stats.length > 0) {

    let statsStarted = false;

    function animateStats() {

        if (statsStarted) return;

        statsStarted = true;

        const duration = 2200;

        stats.forEach(function (stat) {

            const target = Number(stat.dataset.target);
            const decimals = Number(stat.dataset.decimals || 0);
            const prefix = stat.dataset.prefix || "";
            const suffix = stat.dataset.suffix || "";

            let startTime = null;

            function updateNumber(timestamp) {

                if (startTime === null) {
                    startTime = timestamp;
                }

                const progress = Math.min(
                    (timestamp - startTime) / duration,
                    1
                );

                // Smooth ease-out animation
                const easedProgress =
                    1 - Math.pow(1 - progress, 4);

                const current = target * easedProgress;

                stat.textContent =
                    prefix + current.toFixed(decimals) + suffix;

                if (progress < 1) {

                    requestAnimationFrame(updateNumber);

                } else {

                    stat.textContent =
                        prefix + target.toFixed(decimals) + suffix;

                }
            }

            requestAnimationFrame(updateNumber);

        });
    }

    // Start counting only when the stats section
    // becomes visible while scrolling.

    const statsObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    animateStats();

                    statsObserver.disconnect();

                }

            });

        },
        {
            threshold: 0.25
        }
    );

    statsObserver.observe(statsSection);
}


/* HEADER BACGROUND ON SCROLL*/

const header = document.querySelector(".site-header");


window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.08)";

    } else {

        header.style.boxShadow = "none";

    }

});

/* MOBILE DROPDOWNS */
document.querySelectorAll(".mobile-dropdown-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
        btn.parentElement.classList.toggle("open");
    });
});


