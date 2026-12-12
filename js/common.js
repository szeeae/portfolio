window.onload = function(){
    document.querySelectorAll(".gnb a").forEach(function(link){
        const label = link.textContent.trim()
        const text = document.createElement("span")
        text.className = "nav-roll"
        text.setAttribute("aria-hidden", "true")

        Array.from(label).forEach(function(character, index){
            const letter = document.createElement("span")
            letter.className = "nav-roll-letter"
            letter.textContent = character
            letter.dataset.letter = character
            letter.style.setProperty("--roll-delay", (index * 18) + "ms")
            text.append(letter)
        })

        link.setAttribute("aria-label", label)
        link.replaceChildren(text)
    })

    document.querySelector(".btnMoGnb").addEventListener("click",function(e){
        e.preventDefault()
        document.querySelector("nav.mo").classList.add("on")
        return false
    })
    document.querySelector(".btnClose").addEventListener("click",function(e){
        e.preventDefault()
        document.querySelector("nav.mo").classList.remove("on")
    })

    let moGnba = document.querySelectorAll(".moGnb a")
    for(let i=0 ; i<moGnba.length ; i++){
        moGnba[i].addEventListener("click",function(){
            document.querySelector("nav.mo").classList.remove("on")
        })
    }

    const headers = document.querySelectorAll(".portfolio-header")
    let previousScroll = Math.max(0, window.scrollY)

    window.addEventListener("scroll", function(){
        const currentScroll = Math.max(0, window.scrollY)
        const delta = currentScroll - previousScroll
        if (currentScroll > 72 && Math.abs(delta) < 8) return

        const hideHeader = currentScroll > 72 && delta > 0
        headers.forEach(function(header){
            header.classList.toggle("is-scroll-hidden", hideHeader)
        })
        previousScroll = currentScroll
    }, { passive: true })

    let pointerRevealed = false

    function setPointerReveal(isRevealed){
        if (pointerRevealed === isRevealed) return
        pointerRevealed = isRevealed
        headers.forEach(function(header){
            header.classList.toggle("is-pointer-revealed", isRevealed)
        })
    }

    document.addEventListener("pointermove", function(event){
        if (event.pointerType !== "mouse") return

        const overHeaderArea = Array.from(headers).some(function(header){
            // Layout offsets stay in place while the header slides out of view.
            return header.offsetHeight > 0 &&
                event.clientX >= header.offsetLeft &&
                event.clientX <= header.offsetLeft + header.offsetWidth &&
                event.clientY >= 0 &&
                event.clientY <= header.offsetTop + header.offsetHeight
        })
        setPointerReveal(overHeaderArea)
    }, { passive: true })

    document.documentElement.addEventListener("pointerleave", function(){
        setPointerReveal(false)
    })
    window.addEventListener("blur", function(){
        setPointerReveal(false)
    })

    let flag = false
    window.addEventListener("scroll",function(){
        flag = setAnimationToTag(flag)
    })

    let button_page = document.querySelectorAll(".pagination>span")
    let banner_train = document.querySelector(".train")
    let count = 0

    function moveTrain(count){
        banner_train.style.transform = `translateX(${-20*count}%)`
    }

    function pagination(count){
        button_page.forEach(function(btn){
            btn.classList.remove("on")
        })
        button_page[count].classList.add("on")
    }

    button_page.forEach(function(btnpage,index){
        btnpage.addEventListener("click",function(){
            count = index
            moveTrain(count)
            pagination(count)
        })
    })

    function autoSlide(){
        count++

        if(count >= button_page.length){
            count = 0
        }

        moveTrain(count)
        pagination(count)
    }

    setInterval(autoSlide, 3000)


}