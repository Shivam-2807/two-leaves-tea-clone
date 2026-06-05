const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 100) {

        topBar.classList.add(
            "h-0",
        );
        topBar.classList.remove(
            "h-[28px]",
        );
        
        navbar.classList.remove(
            "w-[95%]",
            "lg:w-[98%]",
            "rounded-xl",
            "mt-3"
        );
        
        navbar.classList.add(
            "w-full",
            "rounded-none",
            "mt-0"
        );
        
    } else {
        topBar.classList.add(
            "h-[28px]",
        );
        
        topBar.classList.remove(
            "h-0"
        );

        navbar.classList.remove(
            "w-full",
            "rounded-none",
            "mt-0"
        );

        navbar.classList.add(
            "w-[95%]",
            "lg:w-[98%]",
            "rounded-xl",
            "mt-3"
        );
    }

});