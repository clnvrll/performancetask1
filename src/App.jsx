import React, { useState, useEffect } from "react";

// A list of question objects (demonstrates use of a list)
const questions = [
  { question: "What does CPU stand for?", choices: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility"], correct: 0 },
  { question: "Which language is for web structure?", choices: ["Python", "Java", "HTML"], correct: 2 },
  { question: 'What does "bug" mean in programming?', choices: ["A fast program", "An error in code", "A type of loop"], correct: 1 },
  { question: "Which of these is a loop?", choices: ["if/else", "function", "for loop"], correct: 2 },
  { question: "What stores a value in code?", choices: ["A loop", "A variable", "A comment"], correct: 1 },
];

export default function App() {
  const [screen, setScreen] = useState("quiz");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const q = questions[currentIndex];

  // Example of a simple for-loop (explicit for/while requirement)
  // This tallies the total number of answer choices across all questions.
  let totalChoices = 0;
  for (let i = 0; i < questions.length; i++) {
    totalChoices += questions[i].choices.length;
  }

  // Keyboard input: allow selecting choices by pressing 1..4 keys
  useEffect(() => {
    function onKey(e) {
      if (screen !== "quiz") return; // only active during quiz
      const k = e.key;
      if (k >= '1' && k <= '9') {
        const idx = parseInt(k, 10) - 1;
        if (idx >= 0 && idx < q.choices.length) handleAnswer(idx);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, currentIndex, q, chosen]);

  function handleAnswer(i) {
    if (chosen !== null) return;
    setChosen(i);
    if (i === q.correct) setScore(s => s + 1);
  }

  function handleNext() {
    const next = currentIndex + 1;
    if (next < questions.length) { setCurrentIndex(next); setChosen(null); }
    else setScreen("result");
  }

  function restart() { setCurrentIndex(0); setScore(0); setChosen(null); setScreen("quiz"); }

  function getBtnStyle(i) {
    const base = { display:"block", width:"100%", padding:"12px 16px", marginBottom:10, borderRadius:8, border:"none", fontSize:15, textAlign:"left", cursor: chosen===null?"pointer":"default", fontFamily:"Arial" };
    if (chosen === null) return { ...base, background:"#0f3460", color:"white" };
    if (i === q.correct) return { ...base, background:"#2d6a4f", color:"white" };
    if (i === chosen) return { ...base, background:"#7b2d2d", color:"white" };
    return { ...base, background:"#ccc", color:"#888" };
  }

  const resultMsg = score === questions.length ? "🏆 Perfect score!!" : score >= 3 ? "👍 Nice work!" : "📚 Keep studying!";

  return (
    <div style={{background:"#1e1e2e",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:30,fontFamily:"Arial"}}>
      <p style={{color:"#555",fontSize:11,letterSpacing:3,textTransform:"uppercase",marginBottom:16}}>code.org — App Lab</p>
      <div style={{background:"#111",borderRadius:20,padding:18,boxShadow:"0 0 0 2px #444,0 24px 60px rgba(0,0,0,.7)"}}>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:14}}>
          {['#ff5f57','#ffbd2e','#28c840'].map(c=><div key={c} style={{width:12,height:12,borderRadius:"50%",background:c}}/>)}
          <span style={{color:"#444",fontSize:11,marginLeft:"auto"}}>App Lab — quiz_game</span>
        </div>
        <div style={{width:360,height:500,background:"#f5f6fa",borderRadius:10,overflow:"hidden"}}>
          {screen==="quiz" ? (
            <div style={{padding:"20px 16px"}}>
              <div style={{textAlign:"center",fontSize:22,fontWeight:"bold",color:"#e94560",marginBottom:4}}>🧠 Quiz Game</div>
              <div style={{textAlign:"center",fontSize:13,color:"#999",marginBottom:14}}>Score: {score} | Q{currentIndex+1} of {questions.length}</div>
              <div style={{background:"white",borderRadius:10,padding:14,fontSize:14,color:"#333",textAlign:"center",lineHeight:1.6,boxShadow:"0 2px 8px rgba(0,0,0,.08)",marginBottom:16,minHeight:70}}>{q.question}</div>
              {q.choices.map((choice,i)=>(
                <button key={i} style={getBtnStyle(i)} onClick={()=>handleAnswer(i)}>
                  {String.fromCharCode(65+i)}) {choice}{chosen!==null&&i===q.correct?" ✓":""}
                </button>
              ))}
              {chosen!==null&&<div style={{textAlign:"center",fontSize:15,fontWeight:"bold",color:chosen===q.correct?"#2d6a4f":"#e94560",margin:"6px 0"}}>{chosen===q.correct?"✅ Correct!":"❌ Wrong! Answer: "+q.choices[q.correct]}</div>}
              {chosen!==null&&<button onClick={handleNext} style={{width:"100%",padding:11,background:"#e94560",color:"white",border:"none",borderRadius:8,fontSize:15,fontWeight:"bold",cursor:"pointer",marginTop:6}}>{currentIndex+1<questions.length?"Next Question ➡️":"See Results 🏁"}</button>}
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",padding:30,textAlign:"center"}}>
              <div style={{fontSize:64,marginBottom:10}}>🏆</div>
              <div style={{fontSize:24,fontWeight:"bold",color:"#e94560",marginBottom:10}}>Quiz Complete!</div>
              <div style={{fontSize:16,color:"#555",marginBottom:8}}>You got {score} out of {questions.length} correct!</div>
              <div style={{fontSize:18,fontWeight:"bold",color:"#2d6a4f",marginBottom:28}}>{resultMsg}</div>
              <button onClick={restart} style={{padding:"12px 36px",background:"#e94560",color:"white",border:"none",borderRadius:10,fontSize:16,fontWeight:"bold",cursor:"pointer"}}>🔁 Play Again</button>
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:8,marginTop:14}}>
          {['▶ Run','✏️ Design','{ } Code'].map((t,i)=>(
            <div key={t} style={{flex:1,textAlign:"center",padding:8,borderRadius:6,fontSize:12,fontWeight:"bold",background:i===0?"#e94560":"#222",color:i===0?"white":"#555"}}>{t}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
