function Login(){
    function add(){
        window.location.href = "http://localhost:3000/home";
    }
    return ( <div className="content">
        <h1 align="center">Login Music Melodies</h1>
        <form align="center">
        <input type="text" placeholder="Enter USername" /><br /><br />
        <input type="password" placeholder="Enter Password" /><br /><br />
        <button type="button" onClick={add}>Add</button>
      </form>
    </div>);
}
export default Login;
// import { useState } from "react";
// function Login(){
//     let [login,setLoggedIn]=useState(false);
//     return(
//         <nav>
//             {login ? (<>
        
//             <a>home</a>{"  | "}
//             <a>about</a>{"  | "}
//             <a>contact</a>{"  | "}
//             <button onClick={()=>setLoggedIn(false)}>logout</button>
//            </> 
//         ):

//         (
//         <button onClick={()=>setLoggedIn(true)}>login</button>
//         )
//         }
            
//             </nav>
    
//           );
        
// }
// export default Login;


