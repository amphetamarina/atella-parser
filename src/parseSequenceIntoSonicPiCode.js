/*
import os

sequence = input("Insert sequence:")
tempo = input("Insert tempo:")
synth = input("Insert synth:")
release = 10
parsed_sequence = sequence.replace("T", "B")
print(parsed_sequence)
f = open("output.txt", "w")
f.write(f'use_synth :{synth}\n')

for note in parsed_sequence:
	f.write(f'play :{note}, release: {release} \n')
	f.write(f'sleep {tempo}\n')
f.close()
*/

function parseSequenceIntoSonicPiCode(sequence, with_release = false) {
    let synth = "mod_fm";
    let tempo = "0.25"
    let release = "0.1"
    let parsedSequence = sequence.trim()
    parsedSequence = parsedSequence.replace(/T/g, "B");
    let code = `use_synth :${synth}\n`;
    for (var i = 0; i < parsedSequence.length; i++) {
        console.log(parsedSequence[i])
        if (parsedSequence[i] !== "") {
            if (with_release) {
                code += `play :${parsedSequence[i]}, release: ${release}\n`;
            } else {
                code += `play :${parsedSequence[i]}\n`;
            }
            code += `sleep ${tempo}\n`;
     }
    }
    navigator.clipboard.writeText(code.trim())
    return code.trim();
}


export default parseSequenceIntoSonicPiCode;
