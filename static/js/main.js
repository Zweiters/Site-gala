let partsList = document.getElementById('partsList').children;
let contentsList = document.getElementsByClassName("programContent");

for (let part of partsList) {
    part.addEventListener('click', function (event) {
        let attr = part.getAttribute("data-linked-element");
        for (let elem of contentsList) {
            if (elem.getAttribute("data-linked-element") == attr) {
                elem.classList.add("active");
            } else {
                elem.classList.remove("active");
            }
        }

        for (let p of partsList) {
            if (p.getAttribute("data-linked-element") == attr) {
                p.classList.add("active");
            } else {
                p.classList.remove("active");
            }
        }
    });
}

let navLinks = document.getElementsByClassName('navElement');
let header = document.getElementById('header');
let landing = document.getElementById('sectionLanding');

window.addEventListener('scroll', function (event) {



    if (window.scrollY > landing.offsetHeight) {
        header.className = "fixed";
    } else {
        header.className = "";
    }

    var found = false;

    for (let i = navLinks.length - 1; i >= 0; i--) {
        let link = navLinks[i];

        let target = document.getElementById(link.getAttribute('data-target-id'));

        // && window.scrollY < target.offsetTop + target.offsetHeight - header.offsetHeight

        console.log(window.scrollY + window.innerHeight / 4 + " / " + target.offsetTop + " / " + target.id);

        if (window.scrollY + window.innerHeight / 4 >= target.offsetTop && !found) {
            link.className = "navElement active";
            found = true;
        } else {
            link.className = "navElement";
        }

    }
})

function changeSection(clicked) {

    let id = clicked.getAttribute('data-target-id');

    let target = document.getElementById(id);

    target.scrollIntoView(true);


    let t = target.offsetTop - header.offsetHeight;

    window.scrollTo({ top: t, behavior: "smooth" });

    for (let elem of navLinks) {
        if (elem.getAttribute('data-target-id') == id) {
            elem.className = "navElement active";
        } else {
            elem.className = "navElement";
        }
    }
}