const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

/* SPEAK FUNCTION */
function speak(text){
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.volume = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}

/* WISH FUNCTION */
function wishMe(){
    let hour = new Date().getHours();

    if(hour < 12){
        speak("Good Morning Buddy!");
    }
    else if(hour < 17){
        speak("Good Afternoon Buddy!");
    }
    else{
        speak("Good Evening Buddy!");
    }
}

/* ON LOAD */
window.addEventListener('load', ()=>{
    speak("Initializing Jarvis...");
    wishMe();
});

/* SPEECH RECOGNITION */
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if(!SpeechRecognition){
    alert("Please use Google Chrome");
}
else{

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = ()=>{
        content.textContent = "Listening...";
    };

    recognition.onresult = (event)=>{
        const transcript = event.results[0][0].transcript;
        content.textContent = transcript;
        takeCommand(transcript.toLowerCase());
    };

    recognition.onerror = (event)=>{
        console.log("Error:", event.error);
        speak("Sorry, I didn't catch that");
    };

    btn.addEventListener('click', ()=>{
        recognition.start();
    });

    /* MAIN COMMAND FUNCTION */
    function takeCommand(message){

        /* GREETING */
        if(message.includes("hello") || message.includes("hi")){
            speak("Hello Buddy! How can I help you?");
        }

        /* NAME */
        else if(message.includes("your name") || message.includes("who are you")){
            speak("I am Jarvis, your virtual assistant created by Nivas.");
        }

        /* PROGRAMMING */
        else if(message.includes("what is java")){
            speak("Java is a high level programming language used to build applications.");
        }

        else if(message.includes("what is python")){
            speak("Python is a simple and powerful programming language used in AI and web development.");
        }

        else if(message.includes("what is html")){
            speak("HTML is used to create the structure of web pages.");
        }

        else if(message.includes("what is css")){
            speak("CSS is used to design and style web pages.");
        }

        else if(message.includes("what is javascript")){
            speak("JavaScript is used to make websites interactive.");
        }

        /* GENERAL KNOWLEDGE */
        else if(message.includes("who is narendra modi")){
            speak("Narendra Modi is the Prime Minister of India.");
        }

        else if(message.includes("what is india")){
            speak("India is a country in South Asia known for its diversity and culture.");
        }

        /* TIME */
        else if(message.includes("time")){
            let time = new Date().toLocaleTimeString();
            speak("The time is " + time);
        }

        /* DATE */
        else if(message.includes("date")){
            let date = new Date().toDateString();
            speak("Today's date is " + date);
        }

        /* FUN */
        else if(message.includes("tell me a joke")){
            speak("Why do programmers prefer dark mode? Because light attracts bugs!");
        }

        /* WEATHER */
        else if(message.includes("weather")){
            speak("Opening weather information");
            window.open("https://www.google.com/search?q=weather", "_blank");
        }

        /* OPEN APPS */
        else if(message.includes("open youtube")){
            speak("Opening YouTube");
            window.open("https://youtube.com", "_blank");
        }

        else if(message.includes("open google")){
            speak("Opening Google");
            window.open("https://google.com", "_blank");
        }

        else if(message.includes("open instagram")){
            speak("Opening Instagram");
            window.open("https://instagram.com", "_blank");
        }

        /* SMART SEARCH */
        else if(
            message.includes("search") ||
            message.includes("what is") ||
            message.includes("who is") ||
            message.includes("tell me")
        ){
            let query = message.replace(/search|what is|who is|tell me/g, "").trim();

            speak("Searching for " + query);

            window.open(`https://www.google.com/search?q=${query.replace(/\s+/g, "+")}`, "_blank");
        }

        /* DEFAULT SEARCH */
        else{
            speak("Searching for " + message);

            window.open(`https://www.google.com/search?q=${message.replace(/\s+/g, "+")}`, "_blank");
        }
    }
}