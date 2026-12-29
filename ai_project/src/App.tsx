import {useEffect, useState} from "react";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
}

const botLoading: string[] = [
    "Pondering...",
    "Thinking...",
    "Processing...",
    "Tiding...",
]


function App() {
  const [text, setText] = useState<String>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => { //useEffect to create timer
    if(!isLoading) return; // exit the effect if its not loading

    const loadingMessage = setInterval(() => { //setInterval executes after a specified amount of time
      setLoading((prevIndex) => { //prevIndex is the parameter (originally set at 0)
        const nextIndex = prevIndex + 1;

        if (nextIndex >= botLoading.length) {
          return 0;
        }

        return nextIndex;
      });
    },1500)

    return () => { //function to run code later, not immediately
      clearInterval(loadingMessage);
    }

  }, [isLoading]); // Dependency array, reruns when isLoading changes

  const handleSubmit = async (e: React.FormEvent)=> {
    e.preventDefault();

    setIsLoading(true);
    setLoading(0);

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text: text
    };

    setMessages((prev) => [...prev, userMessage]); // (prev) prevents overwriting previous messages. ...prev is a spread operator, putting each message into a new array
    setText(""); // Clear the input box (text still holds the input sent)

    try{
      const response = await fetch("http://localhost:3000/api/chat", { // fetch api chat,
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ prompt: text }) // send the user input to the api as "prompt"
      })

      const data = await response.json(); // turn the response into json

      const botMessage: Message = { // set of rules for the message to follow
        id: Date.now() + 1,
        sender: "bot",
        text: data.reply // "reply" comes from the backend (*reply:* interaction.output_text)
      }

      setMessages((prev) => [...prev, botMessage]); // (prev) prevents overwriting previous messages. ...prev is a spread operator, putting each message into a new array
    }

    catch(err){
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className='relative min-h-screen overflow-hidden bg-white'>
        <form onSubmit={handleSubmit}> {/* wrapped in form onSubmit for a enter to send behavior */}
          <div className='flex flex-col items-center'>
            <div className='overflow-y-hidden h-screen w-full flex justify-center'>
              <ul className='w-full max-w-7xl h-full p-6 flex gap-20 flex-col justify-end items-end'>
                {messages.map((msg: Message) => ( // have to map to add each messages. msg: Message is telling it to follow the structure
                    <li
                        key={msg.id}
                        className={`rounded-lg shadow-md p-2 ${
                            msg.sender === 'user'
                                ? 'self-end bg-[#1C6E8C] text-white' // if the sender is user, these are the properties
                                : 'self-start bg-white text-black' // if not, these are the properties
                        }`}
                    >
                      {msg.text}
                    </li>
                ))}
                {isLoading && <li className='p-2 rounded-lg shadow-md self-start bg-white text-black'>{botLoading[loading]}</li>} {/* If isLoading is true, display the div; otherwise, display nothing. */}
              </ul>
            </div>
            <div className='bg-[#D0CCD0] py-5 w-full max-w-7xl mb-20 rounded-2xl shadow-lg shadow-gray-300'>
              <input
                  type='text'
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className='w-full mx-5 focus:outline-none font-semibold'
              />
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default App
