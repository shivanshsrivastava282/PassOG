import React, { useRef } from 'react'
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
  const ref = useRef()
  const passwordRef = useRef()
  const [passwordArray, setPasswordArray] = useState([])
  const [form, setform] = useState({ site: "", username: "", password: "" })


  const getPasswords= async() => {
    
    let req=await fetch("http://localhost:3000/")
    //  let passwords = localStorage.getItem("passwords")
    let passwords=await req.json()
    // if (passwords) {
      // setPasswordArray(JSON.parse(passwords))
      // }
      console.log(passwords)
      setPasswordArray(passwords)
  }
  

  useEffect(() => {
    getPasswords()
   


  }, [])



  const showPassword = () => {
    passwordRef.current.type = "text"
    if (ref.current.src.includes("icons/noeye.png")) {
      passwordRef.current.type = "password"

      ref.current.src = "icons/eye.png"
    } else {
      passwordRef.current.type = "text"

      ref.current.src = "icons/noeye.png"
    }



  }

  const savePassword = async () => {
    if(form.site.length>3 && form.username.length>3 && form.password.length>3){

      //if any such id exists in the db ,delete it
       await fetch("http://localhost:3000/",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:form.id})}) 

      setPasswordArray([...passwordArray, {...form,id:uuidv4()}])
      // localStorage.setItem("passwords", JSON.stringify([...passwordArray,  {...form,id:uuidv4()}]))
       await fetch("http://localhost:3000/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,id:uuidv4()})})
      setform({ site: "", username: "", password: "" })
      toast('Password Saved!!!', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        
      });
    }else{
      toast('Invalid length of inputs', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        
      });
    }
  }
  
  const deletePassword = async(id) => {
    console.log(`delete pass with id this ${id}`)
    if(confirm("Do you really want to delete this password")){

      setPasswordArray(passwordArray.filter((item)=>item.id!==id))
      // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((item)=>item.id!==id)))
       let res= await fetch("http://localhost:3000/",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:id})})
    }


  }

  const editPassword =async(id)=>{
      setform({...passwordArray.filter((i)=>i.id===id)[0],id:id})
      setPasswordArray(passwordArray.filter((item)=>item.id!==id))
      


  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  const copyText = (text) => {
    navigator.clipboard.writeText(text)
    toast('Copied to clipboard', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",

    });

  }



  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"

      />
      <div className=" absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      <div className="max-w-4xl  mx-auto px-5 py-5">
        <h1 className='px-4 text-4xl font-bold text-center text-blue-400'>PassOG</h1>
        <p className='px-4 text-blue-300 text-lg text-center'>Your own Password Manager</p>
        <div className='flex flex-col p-4 items-center gap-8'>
          <input value={form.site} onChange={handleChange} className='border border-blue-200 w-full  rounded-full p-4 py-1 text-blue-200' placeholder='Enter website URL' type="text" name="site" id="site" />
          <div className="flex flex-col md:flex-row w-full gap-8">
            <input value={form.username} onChange={handleChange} className='border border-blue-200 w-full  rounded-full p-4 py-1 text-blue-200' name='username' placeholder='Enter Username' id='username' type="text" />
            <div className="relative">
              <input ref={passwordRef} value={form.password} onChange={handleChange} className='border border-blue-200 w-full  rounded-full p-4 py-1 text-blue-200' placeholder='Enter Password' type="password" id='password' name='password' />
              <span className='absolute right-0 top-0 py-1 px-1.5 cursor-pointer text-blue-300 ' onClick={showPassword}>
                <img ref={ref} src="icons/eye.png" alt="" />
              </span>

            </div>
          </div>
          <button onClick={savePassword} className='text-blue-300 gap-2 flex hover:border border-blue-200 justify-center items-center px-4 hover:bg-gray-700 py-2 rounded-full bg-gray-950 w-fit'>
            <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json"
              trigger="hover"></lord-icon>
            Save Password </button>
        </div>
        <div className="passwords text-blue-300">
          <h2 className='font-bold text-xl py-4'>Your Passwords</h2>
          {passwordArray.length === 0 && <div>No passwords to shown</div>}
          <div className='overflow-x-auto w-full rounded-md'>

          
          {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden bg-gray-900">
            <thead className='text-center'>
              <tr>
                <th className='py-2'>Site</th>
                <th className='py-2'>Username</th>
                <th className='py-2'>Password</th>
                <th className='py-2'>Actions</th>
              </tr>
            </thead>
            <tbody className='text-center bg-black'>
              {passwordArray.map((item, index) => {
                return <tr key={index}>
                  <td className=' py-2  '><div className='flex justify-center items-center'>
                    <a className='mx-1' href={item.site} target='_blank'>{item.site}</a><span onClick={() => { copyText(item.site) }}>
                      <lord-icon style={{ "paddingTop": "4px", "paddingLeft": "3px" }} src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover"></lord-icon>
                    </span>
                  </div>
                  </td>
                  <td className='py-2 '><div className='flex justify-center items-center'><span>{item.username}</span><span onClick={() => { copyText(item.username) }} className="">
                    <lord-icon style={{ "paddingTop": "4px", "paddingLeft": "3px" }} src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover"></lord-icon>
                  </span></div></td>
                  <td className='py-2 '><div className='flex justify-center items-center'><span>{"*".repeat(item.password.length)}</span><span onClick={() => { copyText(item.password) }} className="">
                    <lord-icon style={{ "paddingTop": "4px", "paddingLeft": "3px" }} src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover"></lord-icon>
                  </span></div></td>
                  <td><span onClick={()=>{editPassword(item.id)}} className="material-symbols-outlined cursor-pointer mx-1">
                    edit_square
                  </span>
                    <span onClick={()=>{deletePassword(item.id)}} className="material-symbols-outlined cursor-pointer mx-1">
                      delete
                    </span></td>
                </tr>
              })}
            </tbody>
          </table>}
          </div>
        </div>
      </div>

    </div>
  )
}

export default Manager
