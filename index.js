function buttons() {
    let name = document.getElementById("input").value;
    let output = document.getElementById("output");

    if (name === "") {
        output.textContent = "Please enter your name!";
        output.style.color = "red";
        return;
    }

    let message = `Hello ${name}!, Happy Happy Birthday my litte sister!!!, I may be not your biological big brother but I'll be your "kakampi, ka yap, shoulders to cry on, etc." like what biological big brothers do—I'm sorry mol if we hurt you back then, but i promise you that I'll stay by your side forever and be there for you whenever you need me. Kiefer may have lied to you, yet i would never do the same thing to you, i promise to stay by your side mol, since you can't fully trust anyone in this generation—i hope your birthday becomes memorable and unforgettable even tho kiefer is no longer with us.

Once again, Happy Birthday Mol!! enjoy your day!!`;
    
    output.style.font = "bold";
    output.style.color = "purple";
    output.textContent = "";

    let i = 0;

    function typeEffect() {
        if (i < message.length) {
            output.textContent += message.charAt(i);
            i++;
            setTimeout(typeEffect, 50); // speed of typing
        }
    }

    typeEffect();
}