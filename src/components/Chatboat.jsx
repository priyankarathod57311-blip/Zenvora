// import React, { useState } from 'react'

// function Chatbot() {
//     let [question, setquestion]=useState("");
//     let [chat, setchats]=useState([]);
   
//    async function send(){

//     let msg=question;

//     setchats([...chat, {type:"you", message:msg}])
//     setquestion("");

//     let res=await fetch("https://api.openai.com/v1/chat/completions",  {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": "Bearer " + apikey
//       },

//       body: JSON.stringify({
//         model: "gpt-4o-mini",
//         messages: [
//           { role: "user", content: msg }
//         ],
//         max_tokens: 100
//       })

//    })


//    let response=await res.json();

//    console.log(response);
   
//     }
 
//   return (
//     <div>
     
//       <div id="main">
//       </div>
//       <input type="text" name="" placeholder='Enter your question' value={question}  onChange={(e)=>{setquestion(e.target.value)}} id="" />
//        <button onClick={send}>send</button>
//     </div>
//   )
// }

// export default Chatbot
