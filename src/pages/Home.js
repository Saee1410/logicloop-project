import React from 'react';
import { useNavigate  } from 'react-router-dom';
import { Bot, Mic, MessageSquare } from 'lucide-react';
import editorImage from '../assets/code.png';
import startSound from '../assets/game-start.mp3';

// import './App.css';

const Home =() => {
    const navigate = useNavigate();
   // Audio object create kara
    const audio = new Audio(startSound);

    const playSound = () => {
        // Reset sound to start (multiple clicks sathi)
        audio.currentTime = 0; 
        
        // Play karnyacha prayatna kara
        audio.play().catch(error => {
            console.log("Sound play karnyacha prayatna kela pan browser ne adavle. Ekda screen var click kara!", error);
        });
    };

    return (
        <div className='container'>
            {/* <nav className='navbar'>
                <h2 className='logo'>LogicLoop</h2>
            </nav> */}

            <section className='hero-section'>
                <div className='hero-content'>
                    <h1 className='hero-title'>CODE BEYOND <br/> LIMITS...!</h1>
                    <p className='hero-subtitle'>Innovate, Learn, and Conqure Challenges.</p>
                    <button className="start-coding-btn" onClick={() => { playSound(); navigate('/login'); }}>START CODING NOW</button>
                </div>
                <div className='editor-display'>
                    <img src={editorImage} alt="Editor" />
                </div>
            </section>

            <section className='features-section'>
                <h2 className='section-title'>UNIQUE FEATURES</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <Bot size={48} color="var(--neon-blue)"/>
                        <h3>AI Debugger</h3>
                        <p>Hints and assistance fron AI.</p>
                        </div>

                        <div className="feature-card">
                       <Mic size={48} color="var(--neon-purple)" />
                      <h3>Voice-to-Code</h3>
                       <p>Code using your voice.</p>
                    </div> 

                    <div className="feature-card">
                    <MessageSquare size={48} color="#00E5FF" />
                     <h3>Regional Help</h3>
                     <p>Learn in Marathi/Hindi.</p>
                     </div>

                </div>
            </section>
        </div>
    )
}


export default Home;