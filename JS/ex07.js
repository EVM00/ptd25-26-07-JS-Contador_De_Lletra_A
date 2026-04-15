function proceder() {
    let val_text = document.getElementById("text0").value;
    document.getElementById("output0").innerHTML = "";
    let cont = 0;



    for (let i = 0; i < val_text.length; i++) {
       if (val_text[i] == "a") {
           cont++;
       }
    }
    output0.innerHTML += `L'array conte ${cont} lletres "a"`;
}