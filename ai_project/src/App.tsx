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
      <div className='relative min-h-screen overflow-hidden bg-white'>

        <form onSubmit={handleSubmit}>
          <div className='p-6 flex items-center justify-center bg-violet-300'>
            {response}
          </div>
          <div className='h-screen flex flex-col justify-end items-center'>
            <div className='bg-[#D0CCD0] py-5 w-full max-w-7xl mb-20 rounded-2xl'>
              <input
                  type='text'
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className=''
              />
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default App
