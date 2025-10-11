import axios from "../Axios/Axios.js"

export const signupuser = async (signupname, signupmail, signuppassword, signupconfirmpassword, setOpen, setMessage, setSeverity) => {
    if (!signupname || !signupmail || !signuppassword || !signupconfirmpassword) {
        // alert("Please fill all the data")
        setOpen(true)
        setMessage("Please fill all the data")
        setSeverity("info")
    }
    else {
        if (signuppassword === signupconfirmpassword) {
            const userdata = {
                name: signupname,
                mail: signupmail,
                password: signuppassword
            }

            try {
                const response = await axios.post('/signup', userdata)
                if (response.data.message === "Signup Successfull") {
                    // alert(response.data.message)
                    setOpen(true)
                    setMessage(response.data.message)
                    setSeverity("success")
                }
                else {
                    // alert(response.data.message)
                    setOpen(true)
                    setMessage(response.data.message)
                    setSeverity("error")
                }
            } catch (error) {
                console.log("error");

            }
        }
        else {
            // alert("password and confirmpassword are not match")
            setOpen(true)
            setMessage("password and confirmpassword are not match")
            setSeverity("info")
        }

    }

}   