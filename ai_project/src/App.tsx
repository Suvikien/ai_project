import {useState} from "react";

function App() {
  const [text, setText] = useState<String>('');
  const [response, setResponse] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent)=> {
    e.preventDefault();

    try{
      const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ prompt: text })
      })

      const data = await response.json();
      setResponse(data.reply);
    }catch(err){
      console.log(err);
    }
  };
  return (
    <>
      <div className='relative min-h-screen overflow-hidden'>
        <form onSubmit={handleSubmit}>
          <input
              type='text'
              value={text}
              onChange={(e) => setText(e.target.value)}
              className='border-1 border-black'
          />
          <div className='p-6 flex items-center justify-center bg-violet-300'>
            {response}
          </div>
        </form>
      </div>
    </>
  )
}

export default App
