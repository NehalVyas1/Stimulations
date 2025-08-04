
const el1 = prompt("Enter first element:");
const el2 = prompt("Enter second element:");
const el3 = prompt("Enter third element:");

const elements = [el1, el2, el3];


const stableCompounds = ["HO", "H2O", "NaCl", "CO2"];


const finalResults = [];


function simulateReaction(el1, el2, delay) {
    const compound = el1 + el2;
    console.log("Reacting " + compound + "...");

    setTimeout(function () {
        let isStable = false;

        for (let i = 0; i < stableCompounds.length; i++) {
            if (compound === stableCompounds[i]) {
                isStable = true;
                break;
            }
        }

        let result = "";
        if (isStable) {
            result = "Compound " + compound + " is Stable.";
        } else {
            result = "Compound " + compound + " is Unstable.";
        }

        console.log(result);
        finalResults.push(result);
    }, delay);
}


function runLab() {
    let delay = 2000;

    for (let i = 0; i < elements.length; i++) {
        for (let j = i + 1; j < elements.length; j++) {
            simulateReaction(elements[i], elements[j], delay);
            delay += 1000;
        }
    }

    const summary = {
        results: finalResults,
        printSummary: function () {
            console.log("\nLab Simulation Complete!");
            console.log("Final Reactions Summary:");
            for (const r of this.results) {
                console.log(r);
            }
        }
    };

    setTimeout(function () {
        summary.printSummary.call(summary);
    }, delay + 1000);
}

runLab()
