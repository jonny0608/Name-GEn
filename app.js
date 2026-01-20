function generateName () {
    const name = document.getElementById("mindset").value ;
    let output = document.getElementById("output");
    let newName = "";
    if (name === "justice" ) {
        newName = "ur gay";
    }
    else if (name === "chaos") {
        newName =" ";
    }
    else if (name === "Sneaky") {
        newName =" ";
    }
    else if (name === "God complex") {
        newName = "";
    }
    else if (name === "obsever") {
        newName =" ";
    }
    output.innerHTML = newName;
    return output;
    
}