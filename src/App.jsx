import './App.css'
import axios from 'axios'
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { RUN_CHATBOT } from './services/api.service'
import { useState } from 'react'

function App() {
  const [input, setinput] = useState("");
  const [output, setoutput] = useState("How Can I Help You ?");
  const [error, seterror] = useState(false);

  async function handleInput(){
    if(!input) return;
    seterror(false);
    setoutput("Generating Response.....");

    try{
      const response = await axios.post(RUN_CHATBOT, {
        message: input
      });

      setoutput(response.data.reply);
    }
    catch(err){
      console.log(err);
      setoutput("Some Error Occured ❌");
      seterror(true);
    }
  }

  return (
    <div className='App'>
     <div className='Chatbot-Section'>
        <div className={`${error? "Output-Error-Section":"Output-Section"}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {output}
          </ReactMarkdown>
        </div>
        
        <div className='Input-Section'>
          <input placeholder='Type your questions' value={input} onChange={(e)=>{
            setinput(e.target.value);
          }}/>

          <button onClick={handleInput}>
            Ask To AI Assistant
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
