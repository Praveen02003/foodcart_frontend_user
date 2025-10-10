import axios from "../Axios/Axios.js"

export const signupuser = async (signupname, signupmail, signuppassword, signupconfirmpassword) => {
    if (!signupname || !signupmail || !signuppassword || !signupconfirmpassword) {
        alert("Please fill all the data")
    }
    else {
        if (signuppassword === signupconfirmpassword) {
            const userdata = {
                name: signupname,
                mail: signupmail,
                password: signuppassword
            }

            try {
                const response = await axios.post('/signup',userdata)
                if (response.data.message === "Signup Successfull") {
                    alert(response.data.message)
                }
                else
                {
                    alert(response.data.message)
                }
            } catch (error) {
                console.log("error");
                
            }
        }
        else
        {
            alert("password and confirmpassword are not match")
        }

    }

}   