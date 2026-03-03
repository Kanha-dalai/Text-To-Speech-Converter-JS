let speech=new SpeechSynthesisUtterance();

let voices=[];

let voiceSelect=document.querySelector("select");

let buttons = document.querySelectorAll("button"); // Select both buttons

let textarea = document.querySelector("textarea");

window.speechSynthesis.onvoiceschanged=()=>{
    voices=window.speechSynthesis.getVoices();
    speech.voice=voices[0];

    voices.forEach((voice,i)=>(voiceSelect.options[i]=new Option(voice.name, i)));
};


voiceSelect.addEventListener("change",()=>{
    speech.voice=voices[voiceSelect.value];
});
    
// 🔊 Listen Button (First Button)
buttons[0].addEventListener("click", () => {
    speech.text = textarea.value;

    // Stop previous speech before starting new one
    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);
});

// 🛑 Stop Button (Second Button)
buttons[1].addEventListener("click", () => {
    window.speechSynthesis.cancel();
});