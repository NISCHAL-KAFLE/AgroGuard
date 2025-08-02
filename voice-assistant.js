document.addEventListener('DOMContentLoaded', function() {
            const micButton = document.getElementById('micButton');
            const responseBox = document.getElementById('responseBox');
            const languageSelector = document.getElementById('languageSelector');
            
            let recognition;
            let isListening = false;
            let currentLanguage = 'en-US';
            
            // Check if browser supports SpeechRecognition
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            
            if (SpeechRecognition) {
                recognition = new SpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = false;
                
                recognition.onstart = function() {
                    isListening = true;
                    micButton.classList.add('listening');
                    responseBox.textContent = currentLanguage === 'ne-NP' ? 'सुन्दैछु...' : 'Listening...';
                    responseBox.style.display = 'block';
                };
                
                recognition.onresult = function(event) {
                    const transcript = event.results[0][0].transcript;
                    responseBox.textContent = currentLanguage === 'ne-NP' ? 
                        `तपाईंले भन्नुभयो: ${transcript}` : 
                        `You said: ${transcript}`;
                    
                    processCommand(transcript);
                };
                
                recognition.onerror = function(event) {
                    responseBox.textContent = currentLanguage === 'ne-NP' ? 
                        'त्रुटि: ' + event.error : 
                        'Error: ' + event.error;
                    stopListening();
                };
                
                recognition.onend = function() {
                    stopListening();
                };
                
                micButton.addEventListener('click', function() {
                    if (isListening) {
                        recognition.stop();
                    } else {
                        // Show language selector on first click
                        if (!micButton.dataset.initialized) {
                            languageSelector.style.display = 'block';
                            micButton.dataset.initialized = 'true';
                            return;
                        }
                        
                        recognition.lang = currentLanguage;
                        recognition.start();
                    }
                });
                
                // Language selection
                document.querySelectorAll('.language-selector button').forEach(button => {
                    button.addEventListener('click', function() {
                        currentLanguage = this.dataset.lang;
                        languageSelector.style.display = 'none';
                        recognition.lang = currentLanguage;
                        recognition.start();
                    });
                });
            } else {
                micButton.disabled = true;
                micButton.title = "Voice recognition not supported in your browser";
                responseBox.textContent = "Voice recognition not supported in your browser";
                responseBox.style.display = 'block';
            }
            
            function stopListening() {
                isListening = false;
                micButton.classList.remove('listening');
            }
            
            function processCommand(command) {
                command = command.toLowerCase();
                let response = '';
                let speakText = '';
                
                // Nepali month responses
                if (command.includes('बैशाख') || command.includes('baishakh') || command.includes('april') || command.includes('may')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'बैशाखमा यी बालीहरू रोप्न सकिन्छ: मकै, कोदो, फापर, उखु' : 
                        'In Baishakh (April/May), you can plant: Maize, Millet, Buckwheat, Sugarcane';
                } 
                else if (command.includes('जेठ') || command.includes('jeth') || command.includes('may') || command.includes('june')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'जेठमा यी बालीहरू रोप्न सकिन्छ: अरहर, मुग, उखु, भिन्डी' : 
                        'In Jeth (May/June), you can plant: Pigeon pea, Green gram, Sugarcane, Okra';
                }
                else if (command.includes('असार') || command.includes('asar') || command.includes('june') || command.includes('july')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'असारमा यी बालीहरू रोप्न सकिन्छ: धान, मकै, कोदो, अलसी' : 
                        'In Asar (June/July), you can plant: Rice, Maize, Millet, Flaxseed';
                }
                else if (command.includes('साउन') || command.includes('shrawan') || command.includes('july') || command.includes('august')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'साउनमा यी बालीहरू रोप्न सकिन्छ: धान, मकै, कोदो, अलसी' : 
                        'In Shrawan (July/August), you can plant: Rice, Maize, Millet, Flaxseed';
                }
                else if (command.includes('भदौ') || command.includes('bhadra') || command.includes('august') || command.includes('september')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'भदौमा यी बालीहरू रोप्न सकिन्छ: धान, बन्दा, तरबूज' : 
                        'In Bhadra (August/September), you can plant: Rice, Pumpkin, Watermelon';
                }
                else if (command.includes('असोज') || command.includes('ashwin') || command.includes('september') || command.includes('october')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'असोजमा यी बालीहरू रोप्न सकिन्छ: गहुं, चना, मास, सरसों' : 
                        'In Ashwin (September/October), you can plant: Wheat, Chickpea, Black gram, Mustard';
                }
                else if (command.includes('कार्तिक') || command.includes('kartik') || command.includes('october') || command.includes('november')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'कार्तिकमा यी बालीहरू रोप्न सकिन्छ: गहुं, चना, मास, सरसों' : 
                        'In Kartik (October/November), you can plant: Wheat, Chickpea, Black gram, Mustard';
                }
                else if (command.includes('मंसिर') || command.includes('mangsir') || command.includes('november') || command.includes('december')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'मंसिरमा यी बालीहरू रोप्न सकिन्छ: गहुं, जौ, चना, आलु' : 
                        'In Mangsir (November/December), you can plant: Wheat, Barley, Chickpea, Potato';
                }
                else if (command.includes('पुष') || command.includes('poush') || command.includes('december') || command.includes('january')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'पुषमा यी बालीहरू रोप्न सकिन्छ: आलु, गाजर, मुला, प्याज' : 
                        'In Poush (December/January), you can plant: Potato, Carrot, Radish, Onion';
                }
                else if (command.includes('माघ') || command.includes('magh') || command.includes('january') || command.includes('february')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'माघमा यी बालीहरू रोप्न सकिन्छ: गाजर, सिमी, आलु, तरुल' : 
                        'In Magh (January/February), you can plant: Carrot, Beans, Potato, Yam';
                }
                else if (command.includes('फाल्गुन') || command.includes('falgun') || command.includes('february') || command.includes('march')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'फाल्गुनमा यी बालीहरू रोप्न सकिन्छ: ककडी, भिन्डी, बन्दा, तरबूज' : 
                        'In Falgun (February/March), you can plant: Cucumber, Okra, Pumpkin, Watermelon';
                }
                else if (command.includes('चैत') || command.includes('chaitra') || command.includes('march') || command.includes('april')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'चैतमा यी बालीहरू रोप्न सकिन्छ: मकै, कोदो, फापर, उखु' : 
                        'In Chaitra (March/April), you can plant: Maize, Millet, Buckwheat, Sugarcane';
                }
                // General queries
                else if (command.includes('hello') || command.includes('hi') || command.includes('नमस्ते') || command.includes('नमस्कार')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'नमस्ते! म किसान सहायक हुँ। तपाईंलाई कस्तो मद्दत चाहिन्छ?' : 
                        'Hello! I am farmer assistant. How can I help you?';
                }
                else if (command.includes('help') || command.includes('मद्दत')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'तपाईंले नेपाली महिना वा महिनाको नाम सोध्न सक्नुहुन्छ, जस्तै: "माघमा के रोप्ने?", "जेठमा कुन बाली?"' : 
                        'You can ask about Nepali months or seasons, like: "What to plant in Magh?", "Which crop in July?"';
                }
                else if (command.includes('thank') || command.includes('धन्यवाद')) {
                    response = currentLanguage === 'ne-NP' ? 
                        'तपाईंलाई धन्यवाद! कृषि सम्बन्धी अरू प्रश्नहरू सोध्नुहोस्।' : 
                        'Thank you! Please ask more agriculture related questions.';
                }
                else {
                    response = currentLanguage === 'ne-NP' ? 
                        'माफ गर्नुहोस्, मैले बुझिन। कृपया फेरि प्रश्न सोध्नुहोस्।' : 
                        "Sorry, I didn't understand. Please ask again.";
                }
                
                // Display response
                responseBox.innerHTML = response;
                responseBox.style.display = 'block';
                
                // Speak the response
                speak(response);
                
                // Hide response after some time
                setTimeout(() => {
                    responseBox.style.display = 'none';
                }, 10000);
            }
            
            function speak(text) {
                if ('speechSynthesis' in window) {
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.lang = currentLanguage;
                    window.speechSynthesis.speak(utterance);
                }
            }
        });